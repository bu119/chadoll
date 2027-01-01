// 저장소(Neon)에 표를 만들고 홈페이지에 처음부터 있던 사진과 일기를 옮긴다. npm run build 앞에 저절로 실행된다.
// 일기는 비어 있을 때만 옮긴다. 그 뒤로는 저장소의 글이 기준이라, 휴대폰에서 쓴 글을 파일이 덮지 않는다.
// 나중에 파일로 더한 일기(addedDiarySlugs)는 한 번만 넣는다. 고치거나 지운 뒤에 배포해도 되돌아오지 않는다.
// 처음 사진(content/photos.ts)의 설명·장면·찍은 달은 파일이 기준이라 배포할 때마다 맞춘다.
// 저장소를 연결하지 않았으면(DATABASE_URL 없음) 건너뛴다.
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";
import { addedDiarySlugs, diaryEntries } from "../content/diary.ts";
import { photoScenes } from "../content/photos.ts";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url) {
  console.log("저장소가 연결되지 않아 파일의 사진과 일기를 그대로 써요.");
} else {
  const sql = neon(url);
  const takenDates = JSON.parse(await readFile(new URL("../content/photo-dates.json", import.meta.url), "utf8"));
  const photos = JSON.stringify(
    photoScenes.flatMap((scene) =>
      scene.photos.map((photo) => ({ ...photo, scene: scene.id, taken: takenDates[photo.id] ?? null })),
    ),
  );
  // 파일은 새 일기가 맨 위라서, 거꾸로 넣어 새 일기의 position 이 가장 크게 한다.
  const diaries = JSON.stringify(diaryEntries.toReversed());
  const added = JSON.stringify(diaryEntries.filter(({ slug }) => addedDiarySlugs.includes(slug)).toReversed());

  const results = await sql.transaction([
    // 배포 두 개가 한꺼번에 실행해도 한 번만 옮기도록 차례를 세운다.
    sql`select pg_advisory_xact_lock(20140724)`,
    sql`
      create table if not exists diaries (
        position bigint generated always as identity primary key,
        slug text not null unique,
        title text not null,
        category text not null,
        body text[] not null,
        photos text[],
        created_at timestamptz not null default now()
      )`,
    // 먼저 만든 표에도 똑같이 맞춘다. 분류를 바꾸면 content/diary.ts 의 diaryCategories 와 함께 고친다.
    // photos 칸은 photos 표로 옮겼다. 이전 배포가 읽을 수 있게 남겨 두고 다음 단계에서 지운다.
    sql`
      alter table diaries
        alter column photos drop not null,
        add column if not exists share_src text,
        add column if not exists updated_at timestamptz not null default now(),
        drop constraint if exists diaries_category_check,
        add constraint diaries_category_check check (category in ('일상', '산책', '여행', '기념일'))`,
    sql`
      create table if not exists photos (
        position bigint generated always as identity primary key,
        id text not null unique,
        src text not null,
        alt text not null,
        width integer not null,
        height integer not null,
        focus text,
        taken text,
        scene text,
        diary_slug text references diaries (slug) on update cascade on delete set null,
        diary_order integer,
        created_at timestamptz not null default now()
      )`,
    // 로그인한 기기. 쿠키의 값은 저장하지 않고 그 해시만 둔다.
    sql`create table if not exists sessions (token_hash text primary key, expires_at timestamptz not null)`,
    sql`create table if not exists login_attempts (ip_hash text not null, at timestamptz not null default now())`,
    // 방명록. owner_hash 는 글을 쓴 기기가 가진 값의 해시로, 본인만 고치고 지울 수 있게 한다.
    sql`
      create table if not exists guestbook (
        id bigint generated always as identity primary key,
        nickname text not null check (char_length(nickname) between 1 and 12),
        message text not null check (char_length(message) between 1 and 200),
        owner_hash text not null,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
    // 일기에 남긴 말과 좋아요. 일기나 사진이 사라지면 함께 지워진다.
    sql`
      create table if not exists diary_comments (
        id bigint generated always as identity primary key,
        diary_slug text not null references diaries (slug) on update cascade on delete cascade,
        nickname text not null check (char_length(nickname) between 1 and 12),
        message text not null check (char_length(message) between 1 and 200),
        owner_hash text not null,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
    sql`create index if not exists diary_comments_diary_slug_idx on diary_comments (diary_slug)`,
    sql`
      create table if not exists diary_likes (
        diary_slug text not null references diaries (slug) on update cascade on delete cascade,
        owner_hash text not null,
        created_at timestamptz not null default now(),
        primary key (diary_slug, owner_hash)
      )`,
    sql`
      create table if not exists photo_likes (
        photo_id text not null references photos (id) on update cascade on delete cascade,
        owner_hash text not null,
        created_at timestamptz not null default now(),
        primary key (photo_id, owner_hash)
      )`,
    // 도배를 막으려고 하루 동안만 두는 기록. 글과 이어지지 않는다. kind 는 guestbook · comment · like 로, 따로 센다.
    sql`create table if not exists guestbook_attempts (ip_hash text not null, at timestamptz not null default now())`,
    sql`alter table guestbook_attempts add column if not exists kind text not null default 'guestbook'`,
    sql`delete from guestbook_attempts where at < now() - interval '1 day'`,
    sql`
      insert into photos (id, src, alt, width, height, focus, taken, scene)
      select p->>'id', '/images/home/' || (p->>'id') || '.jpg', p->>'alt',
        coalesce((p->>'width')::int, 1200), coalesce((p->>'height')::int, 1600), p->>'focus', p->>'taken', p->>'scene'
      from jsonb_array_elements(${photos}::jsonb) with ordinality as list(p, n)
      order by n
      on conflict (id) do update
        set alt = excluded.alt, width = excluded.width, height = excluded.height, focus = excluded.focus, taken = excluded.taken, scene = excluded.scene`,
    sql`
      insert into diaries (slug, title, category, body, photos)
      select
        entry->>'slug', entry->>'title', entry->>'category',
        array(select value from jsonb_array_elements_text(entry->'body') with ordinality order by ordinality),
        array(select value from jsonb_array_elements_text(entry->'photos') with ordinality order by ordinality)
      from jsonb_array_elements(${diaries}::jsonb) with ordinality as list(entry, n)
      where not exists (select 1 from diaries)
      order by n`,
    // 파일로 더한 일기. 넣은 적이 있는 일기는 added_diaries 에 남아 다시 넣지 않는다.
    sql`create table if not exists added_diaries (slug text primary key, at timestamptz not null default now())`,
    sql`
      with fresh as (
        insert into added_diaries (slug)
        select entry->>'slug' from jsonb_array_elements(${added}::jsonb) as list(entry)
        on conflict do nothing
        returning slug
      )
      insert into diaries (slug, title, category, body, photos)
      select
        entry->>'slug', entry->>'title', entry->>'category',
        array(select value from jsonb_array_elements_text(entry->'body') with ordinality order by ordinality),
        array(select value from jsonb_array_elements_text(entry->'photos') with ordinality order by ordinality)
      from jsonb_array_elements(${added}::jsonb) with ordinality as list(entry, n)
      where entry->>'slug' in (select slug from fresh)
      order by n
      on conflict (slug) do nothing`,
    // 일기에 적힌 사진 이름을 photos 표의 연결로 옮긴다. 이미 연결된 일기는 건드리지 않는다.
    sql`
      update photos p set diary_slug = d.slug, diary_order = x.n
      from diaries d, unnest(d.photos) with ordinality as x(id, n)
      where p.id = x.id and p.diary_slug is null
        and not exists (select 1 from photos q where q.diary_slug = d.slug)`,
    // 처음 사진은 파일이 기준이라 일기 안의 순서도 파일에 맞춘다. 첫 사진이 대표 사진이다.
    sql`
      update photos p set diary_order = x.n
      from jsonb_array_elements(${diaries}::jsonb) as list(entry),
        jsonb_array_elements_text(entry->'photos') with ordinality as x(id, n)
      where p.id = x.id and p.diary_slug = entry->>'slug' and p.diary_order is distinct from x.n`,
    sql`
      select
        (select count(*) from diaries)::int as diaries,
        (select count(*) from photos where scene is not null)::int as photos,
        (select count(*) from diaries d where not exists (select 1 from photos p where p.diary_slug = d.slug))::int as bare`,
  ]);
  const [counts] = results.at(-1);
  console.log(`저장소: 일기 ${counts.diaries}편, 사진 ${counts.photos}장`);
  if (counts.bare > 0) throw new Error(`사진이 연결되지 않은 일기가 ${counts.bare}편 있어요.`);
}
