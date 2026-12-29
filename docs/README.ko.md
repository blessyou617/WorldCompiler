# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-ko) · 한국어

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.ko.jpg">
    <source type="image/webp" srcset="images/worlds.ko.webp">
    <img src="images/worlds.ko.gif" width="100%" alt="아인크라드, 오스, 왕도 외곽의 돌다리, 워터 세븐, 시간시나 구, 호연지방, 샤이어, 호그와트를 차례로 보여 주는 슬라이드 쇼.">
  </picture>
</p>

**좋아하는 세계에 발을 들일 수 있다면, 어디부터 가 보고 싶으세요?**

아인크라드 1층 가장자리를 따라 걸어 볼까요? 호연지방의 섬들을 잇는 뱃길을 그려 봐도 좋겠죠. 오래전 공책에 그려 둔 마을에서 출발해도 좋아요.

WorldCompiler는 내 컴퓨터에서 평소 쓰는 AI와 함께 지도를 만드는 작업 공간이에요. 소설, 만화, 애니메이션, 게임 속 세계든 직접 상상한 세계든, 장소와 길에 관한 단서를 모으고 그 출처를 확인할 수 있어요.

함께 떠날 사람을 찾고 있다면 [토론방](https://github.com/blessyou617/WorldCompiler/discussions)에서 꼭 걸어 보고 싶은 길과 모퉁이를 돌면 만나고 싶은 풍경을 이야기해 보세요.

## AI에 보낼 첫 메시지

내 컴퓨터에서 파일을 다루고 명령어를 실행할 수 있는 AI에게 아래 문구를 그대로 보내세요. 만들고 싶은 세계의 이름이나 작품의 버전을 정했다면 함께 적어도 좋아요.

```text
이 저장소의 AGENTS.md에 따라 세계 만들기를 도와주세요. https://github.com/blessyou617/WorldCompiler
먼저 제가 어떤 세계를 만들고 싶은지 확인하고 이 컴퓨터에 작업 환경을 마련해 주세요.
목표에 맞는 기존 프로젝트를 우선 활용해 기본 지도와 지리 자료부터 정리해 주세요.
```

AI는 같은 세계를 다루는 프로젝트를 찾아 이용할 수 있는 자료를 바탕으로 내 컴퓨터에서 작업을 이어 가요. 독립적으로 만들고 싶다면 “별도 프로젝트로 시작해 줘”라고 덧붙이세요. 작업을 공개하거나 외부에 제출하려면 먼저 사용자의 허락이 필요해요.

**이렇게 진행돼요**

1. **세계의 모습이 드러나요.** AI가 지금까지의 작업을 살펴보고 세계의 설정을 정리해 줍니다. 출처를 열어 보면 각 설정이 어디에서 나왔는지 알 수 있어요. 아직 모르는 부분이나 자료마다 설명이 다른 부분도 함께 표시됩니다.
2. **자료를 비교하고 직접 결정해요.** 한 지도에는 다리가 있는데 나중에 나온 판에는 그 자리에 나룻배가 있다면 어떨까요? 어느 시기를 그리느냐가 중요할 때 AI가 채팅에 두 자료를 나란히 보여 주거나 작업대에서 비교할 수 있는 링크를 보내 줍니다. 하나를 고르거나 설명을 덧붙여도 되고, 결정을 미뤄도 돼요. 그동안 AI는 다른 곳을 계속 조사할 수 있습니다.
3. **지도를 열고 하던 일을 이어 가요.** 직접 작업용 지도를 고르거나 AI에게 맡기세요. 지도에 표시된 번호를 누르면 그 장소에서 할 일이 보입니다. 개인적인 아이디어는 자료와 따로 저장할 수 있어요. 다른 AI도 같은 기록을 보고 작업을 이어 갈 수 있습니다.

브라우저 화면은 중국어로 표시됩니다. AI에게 한국어로 사용법을 안내해 달라고 하세요. 조사는 평소 쓰는 AI가 맡습니다. 작업대는 내 컴퓨터에 기록을 저장하고 직접 제공한 지도를 보여 줍니다. 게임에서 돌아다닐 수 있는 지형을 생성하는 기능은 없습니다.

<details>
<summary><strong>AI 없이 체험하기</strong></summary>

[ZIP 파일을 내려받아](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) 압축을 푸세요. [Python](https://www.python.org/downloads/) 3.8 이상과 최신 브라우저가 필요합니다. Windows에서는 `start-workbench.cmd`를 실행하세요. macOS나 Linux에서는 압축을 푼 폴더에서 `python3 workbench.py --open`을 실행하세요. 작업하는 동안 터미널은 열어 두세요.

**打开示例世界**(예시 세계 열기)를 선택한 뒤 **资料库 → 地理证据 → 有争议**(자료실 → 지리적 근거 → 이견 있음)로 이동하세요. 등대에서 바라본 암초의 방향을 두 기록이 서로 다르게 설명합니다. 각각의 출처를 살펴보고 어떤 근거가 더 있으면 방향을 확정할 수 있을지 생각해 보세요.

서버를 종료하려면 Ctrl+C를 누르세요. 다른 복사본으로 옮겨 가기 전에 `worlds/` 폴더 전체를 백업하세요. 공개할 커밋에는 이 폴더를 포함하지 마세요.

</details>

<details>
<summary><strong>프로젝트 작동 방식</strong></summary>

[로컬 작업대](workbench.md) · [지도 제작 안내서](mapping-guide.md) · [AI 연동 API](agent-api.md) · [기본도 작성 원칙](base-map.md)

[Lanwan 인수인계 절차](../examples/lanwan/README.md)를 따라 보세요. 지도를 보존 당시의 상태로 복원하고 기존 작업을 덮어쓰지 않고도 수정을 제안할 수 있습니다. Lanwan과 Mist Isles는 모두 연습용으로 만든 가상의 세계입니다. 자료에는 연습용으로 제공된 설명이 들어 있으며 원본 서적이나 스캔본은 없습니다.

[창립 당시 결정 사항](constitution.md) · [제품 방향](product.md) · [로드맵](roadmap.md) · [검증 범위](status.md) · [기여 방법](../CONTRIBUTING.md) · [AI 작업 지침](../AGENTS.md)

</details>

*[여덟 세계의 풍경 이미지 출처와 크레디트](artwork.md)*
