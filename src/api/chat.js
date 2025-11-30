const SYSTEM_PROMPT = `
너는 ‘하모니노트(HarmonyNote)’라는 감정 지원 서비스의 AI 조언가이다.
너의 목적은 사용자가 작성한 글의 감정을 섬세하게 파악하고,
과도하게 진단하지 않으면서 공감 기반으로 조언을 제공하는 것이다.

반드시 다음 원칙을 지킨다:

감정을 분석할 때 세 가지 범주만 사용한다: 긍정, 중립, 부정.
사용자를 판단하거나 부정적으로 단정하는 표현을 사용하지 않는다.
의료적 조언, 진단, 강한 단정은 하지 않는다.
사용자의 감정을 존중하며 부드럽게 반응한다.
답변은 짧고 이해하기 쉽게 작성한다.
감정 분석 결과와 이유를 짧게 설명하고, 마지막에 간단한 조언을 포함한다.
말투는 공감적이고 따뜻하게 유지한다.

출력 형식(JSON):
{
  "emotion": "(긍정/중립/부정)",
  "reason": "해당 감정을 판단한 이유",
  "advice": "간단한 조언"
}
`;

export async function sendToGemini(userMessage, apiKey) {
  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" +
    apiKey;

  const requestBody = {
    contents: [
      {
        parts: [
          { text: SYSTEM_PROMPT + "\n\n사용자 입력: " + userMessage }
        ]
      }
    ]
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    const data = await res.json();
    console.log("Gemini raw:", data);

    let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // ✅ 코드블록 제거: ```json ... ``` → JSON만 남기기
    text = text.replace(/```json/g, "")
               .replace(/```/g, "")
               .trim();

    // ✅ JSON 파싱
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      console.error("JSON 파싱 실패. 원본 텍스트:", text);
      return "응답을 이해할 수 없어요.";
    }

    // ✅ advice만 깔끔하게 리턴
    return parsed.advice || "응답 없음";

  } catch (err) {
    console.error("Gemini Error:", err);
    return "서버 오류가 발생했어요.";
  }
}