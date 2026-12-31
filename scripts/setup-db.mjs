// 저장소(Neon)에 일기 표를 만들고, content/diary.ts 의 새 일기와 고친 일기를 옮긴다.
// npm run build 앞에 저절로 실행된다. 파일에 없는 일기는 지우지 않는다.
// 휴대폰으로 올리고 고치는 화면이 생기면(2단계) 파일이 저장소의 글을 덮지 않게 옮기기를 없앤다.
// 저장소를 연결하지 않았으면(DATABASE_URL 없음) 건너뛴다.
import { neon } from "@neondatabase/serverless";
import { diaryEntries } from "../content/diary.ts";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url) {
  console.log("일기 저장소가 연결되지 않아 content/diary.ts 를 그대로 써요.");
} else {
  const sql = neon(url);
  // 파일은 새 일기가 맨 위라서, 거꾸로 넣어 새 일기의 position 이 가장 크게 한다.
  const entries = JSON.stringify(diaryEntries.toReversed());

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
        photos text[] not null check (cardinality(photos) > 0),
        created_at timestamptz not null default now()
      )`,
    // 먼저 만든 표에도 똑같이 맞춘다. 분류를 바꾸면 content/diary.ts 의 diaryCategories 와 함께 고친다.
    sql`
      alter table diaries
        add column if not exists updated_at timestamptz not null default now(),
        drop constraint if exists diaries_category_check,
        add constraint diaries_category_check check (category in ('일상', '산책', '여행', '기념일'))`,
    sql`
      insert into diaries (slug, title, category, body, photos)
      select
        entry->>'slug', entry->>'title', entry->>'category',
        array(select value from jsonb_array_elements_text(entry->'body') with ordinality order by ordinality),
        array(select value from jsonb_array_elements_text(entry->'photos') with ordinality order by ordinality)
      from jsonb_array_elements(${entries}::jsonb) with ordinality as list(entry, n)
      order by n
      on conflict (slug) do update
        set title = excluded.title, category = excluded.category, body = excluded.body, photos = excluded.photos,
          updated_at = now()
        where (diaries.title, diaries.category, diaries.body, diaries.photos)
          is distinct from (excluded.title, excluded.category, excluded.body, excluded.photos)
      returning slug`,
    sql`select count(*)::int as count from diaries`,
  ]);
  console.log(`일기 저장소: 새로 옮기거나 고친 일기 ${results[3].length}편, 모두 ${results[4][0].count}편`);
}
