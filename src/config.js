// 배포 설정. 공개 저장소에 그대로 올라가므로 비밀 정보를 넣지 않는다.

/**
 * 의견 설문지(Google 설문지). `form`이 비어 있으면 화면에서 "의견 보내기" 링크를 숨긴다.
 * 값은 설문지의 "미리 채워진 링크"에서 얻는다(`docs/feedback-form.md`).
 * - form: 응답 주소, `https://docs.google.com/forms/d/e/<번호>/viewform` 꼴(물음표 뒤는 빼고)
 * - runField: "판 정보" 칸 이름, `entry.<숫자>` 꼴. 비우면 판 정보를 채우지 않고 연다.
 */
export const FEEDBACK = {
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSdyN7HUQNcIwU_4GcCOlDs3ifQTniE-7K1xHpeGotVrmq-9fw/viewform',
  runField: 'entry.1604649969',
};

/**
 * 방문 집계(직접 만든 Cloudflare Worker, `worker/`). `endpoint`가 비어 있으면 아무것도 보내지 않는다.
 * - endpoint: 집계 서버 주소(`https://clearance-counter.<계정>.workers.dev`, 끝의 `/` 없이)
 * - host: 이 주소에서 열렸을 때만 센다(개발·미리 보기·다른 곳에 올린 사본은 세지 않음)
 * 무엇을 보내는지는 `src/ui/analytics.js`, 서버와 배포는 `docs/analytics.md`.
 */
export const ANALYTICS = {
  endpoint: 'https://clearance-counter.clearance-counter.workers.dev',
  host: 'clearance-redacted.github.io',
};
