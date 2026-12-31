// 저장소(Neon)에 일기 표를 만들고, 비어 있으면 content/diary.ts 의 일기를 옮긴다.
// npm run build 앞에 저절로 실행된다. 이미 일기가 있으면 아무것도 바꾸지 않는다.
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
    sql`
      insert into diaries (slug, title, category, body, photos)
      select
        entry->>'slug', entry->>'title', entry->>'category',
        array(select value from jsonb_array_elements_text(entry->'body') with ordinality order by ordinality),
        array(select value from jsonb_array_elements_text(entry->'photos') with ordinality order by ordinality)
      from jsonb_array_elements(${entries}::jsonb) with ordinality as list(entry, n)
      where not exists (select 1 from diaries)
      order by n
      returning slug`,
    sql`select count(*)::int as count from diaries`,
  ]);
  console.log(`일기 저장소: 새로 옮긴 일기 ${results[2].length}편, 모두 ${results[3][0].count}편`);
}
