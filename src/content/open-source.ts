export interface ExternalPrItem {
  repo: string;
  prNumber: string;
  summary: string;
  href: string;
}

export interface PublicToolItem {
  name: string;
  tag: string;
  summary: string;
  href: string;
}

export const OSS_MERGED_PRS_URL =
  "https://github.com/search?q=is%3Apr+author%3Asjh9714+is%3Amerged+-user%3Asjh9714+-user%3Ajsk4581+-org%3Agaga-studio+-org%3Atech4good-2026+-org%3Akio-vibe+-org%3Alikelion-cuk-backend-12th+-org%3ATeam-Back-likelion+-org%3AMeotSamPing+-org%3AUMC-CUK-11th+-org%3ANerdinary-Hackerton20261121-5Team+-org%3Ahackathon-1114+-org%3Aneordinary-11th+-repo%3Aawesome-dsh-plugin%2Fawesome-dsh-plugin+-repo%3A0xsline%2Fawesome-deepseek-harness+-repo%3ADominic789654%2Fawesome-deepseek-harness+-repo%3AZhiyuan-Fan%2FAwesome-DeepSeek-Harness-Plugins+-repo%3Aimsai-sh%2Fawesome-deepseek-harness-plugins+-repo%3Abruc3van%2Fawesome-dsh-plugin-pro+-repo%3Abeancookie%2Fawesome-dsh-plugin+-repo%3Ajustlearner010%2Fdsh-plugin-market+-repo%3Akaranb192%2Fawesome-claude-skills+-repo%3Ahashgraph-online%2Fawesome-ai-plugins+-repo%3Adavepoon%2Fbuildwithclaude+-repo%3Aup-for-grabs%2Fup-for-grabs.net+-repo%3AElectricitysheep%2Fdsh-handbook+-repo%3Asandbaseai%2Fdeepseek-harness-handbook+-repo%3Aecogetaway%2Foss-ai-contribution-policy&type=pullrequests";

export const openSourceHighlights = {
  mergedCountLabel: "PR 90+건 머지",
  externalPrs: [
    {
      repo: "github/spec-kit",
      prNumber: "#2988",
      summary: "개발 모드로 설치한 심볼릭 링크 Codex 스킬이 로드되지 않던 문제 수정",
      href: "https://github.com/github/spec-kit/pull/2988",
    },
    {
      repo: "nvm-sh/nvm",
      prNumber: "#3854",
      summary: ".nvmrc에 주석이 있을 때 정규식 오류로 버전 조회가 실패하던 문제 수정",
      href: "https://github.com/nvm-sh/nvm/pull/3854",
    },
    {
      repo: "psf/black",
      prNumber: "#5189",
      summary: "# fmt: off 블록 뒤에 with 문이 오면 문법이 깨진 코드를 출력하던 문제 수정",
      href: "https://github.com/psf/black/pull/5189",
    },
  ] satisfies ExternalPrItem[],
  publicTools: [
    {
      name: "mergewarden",
      tag: "Web · CLI · Action",
      summary: "AI · 로그인 없이 PR 변경 파일만으로 머지 전 위험 신호를 규칙 기반으로 진단",
      href: "https://github.com/sjh9714/mergewarden",
    },
    {
      name: "dsh-win32",
      tag: "npm CLI",
      summary: "WSL 없이 네이티브 윈도우에서 DeepSeek Harness 환경을 점검 · 복구하는 CLI",
      href: "https://github.com/sjh9714/dsh-win32",
    },
    {
      name: "krea2-wildcards",
      tag: "Web · ComfyUI",
      summary: "Krea 2 프롬프트 514개와 생성 결과를 정리한 웹 갤러리 · 와일드카드 패키지",
      href: "https://github.com/sjh9714/krea2-wildcards",
    },
  ] satisfies PublicToolItem[],
} as const;
