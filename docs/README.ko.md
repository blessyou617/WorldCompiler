# WorldCompiler

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<p align="center">
  <a href="images/aincrad.jpg"><img src="images/aincrad.jpg" width="45%" alt="《소드 아트 온라인》의 부유성 아인크라드"></a>
  <a href="images/hoenn.jpg"><img src="images/hoenn.jpg" width="54%" alt="화산부터 동쪽 섬들까지 한눈에 보이는 《포켓몬스터》의 호연지방 지도"></a>
</p>

**좋아하는 세계에 발을 들일 수 있다면, 어디부터 가 보고 싶으세요?**

아인크라드 1층 가장자리를 따라 걸어 볼까요? 호연지방의 섬들을 잇는 뱃길을 그려 봐도 좋겠죠. 오래전 공책에 그려 둔 마을에서 출발해도 좋아요.

WorldCompiler는 평소 쓰는 AI와 함께 단서를 모으고, 하나하나 출처를 짚어 가며 지도를 구상하는 공간입니다.

## AI에 보낼 첫 메시지

아래 문구에서 **[세계 이름]** 부분만 바꿔서 통째로 복사하세요. 내 컴퓨터에서 파일을 다루고 명령어를 실행할 수 있는 AI 비서에게 보내면 됩니다.

```text
WorldCompiler로 [세계 이름]을 함께 만들어 주세요.
내 컴퓨터에 없다면 여기서 받아 주세요. https://github.com/blessyou617/WorldCompiler
AGENTS.md에 따라 작업대를 열고 해당 프로젝트가 있으면 이어서 작업해 주세요.
일치하는 프로젝트가 없을 때만 새로 만들어 주세요.
이 컴퓨터에서 열 수 있는 프로젝트 링크를 보내고 바로 조사를 시작해 주세요.
진행 상황과 내가 꼭 결정해야 할 사항을 한국어로 알려 주세요.
출처를 밝히고 그림이나 표로 선택지를 비교해 주세요.
내 파일은 이 컴퓨터에만 보관해 주세요.
```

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

[창립 당시 결정 사항](constitution.md) · [제품 방향](product.md) · [로드맵](roadmap.md) · [검증 범위](status.md) · [기여 방법](../AGENTS.md)

</details>

*이 페이지에 영감을 준 《소드 아트 온라인》과 《포켓몬스터》의 세계를 담은 이미지입니다. [이미지 출처](artwork.md)*
