import { createElement, useEffect, useState } from "react";

export function AboutPage({ serverSideProps }) {
  const [data, setData] = useState(serverSideProps?.data ?? null);
  const [loading, setLoading] = useState(!serverSideProps?.data);
  const [error, setError] = useState(serverSideProps?.error ?? null);

  useEffect(() => {
    if (serverSideProps?.data) {
      console.log(
        "About 컴포넌트 마운트됨: 데이터가 이미 있으므로(SSR) 데이터 요청 스킵",
      );
      return;
    }
    console.log("About 컴포넌트 마운트됨: 데이터 요청 시작");

    // 비동기 함수 정의
    const fetchData = async () => {
      try {
        const response = await fetch("/api/about-data");
        if (!response.ok) {
          throw new Error("네트워크 응답이 올바르지 않습니다.");
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // 성공하든 실패하든 로딩은 끝남
      }
    };

    fetchData();

    // Cleanup 함수: 컴포넌트가 사라질 때(Unmount) 실행
    return () => {
      console.log("About 컴포넌트 언마운트: 청소 작업");
      // 만약 요청 취소(AbortController) 로직이 있다면 여기에 들어갑니다.
    };
  }, []); // 빈 배열: 컴포넌트가 처음 나타날 때 딱 한 번만 실행

  // [추가] 폼 제출 핸들러 (JS가 켜져 있을 때만 동작)
  const handleSubmit = async (e) => {
    e.preventDefault(); // 기본 폼 제출(새로고침) 막기

    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData); // { author: "...", content: "..." }

    console.log("클라이언트: Server Action 호출 (Fetch)");

    // API 라우트가 아니라, 액션 ID를 호출합니다.
    const res = await fetch("/__action?id=addComment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json();
    alert(result.message); // "방명록이 등록되었습니다!"

    // 여기서 리스트 갱신 로직이 들어가면 완벽 (revalidate)
    e.target.reset();
  };

  // [조건부 렌더링] 상태에 따라 다른 UI를 보여줍니다.
  if (loading) {
    return createElement(
      "div",
      null,
      "⏳ 데이터를 열심히 가져오는 중입니다...",
    );
  }

  if (error) {
    return createElement(
      "div",
      { style: { color: "red" } },
      `에러 발생: ${error}`,
    );
  }

  // 데이터 로딩 완료 시
  return createElement(
    "div",
    null,
    createElement("h1", null, "ℹ️ 소개 페이지"),
    createElement(
      "div",
      {
        style: {
          border: "1px solid #ddd",
          padding: "15px",
          borderRadius: "8px",
        },
      },
      createElement("h2", null, data.title),
      createElement("p", null, data.description),
      createElement(
        "small",
        { style: { color: "#888" } },
        `서버 응답 시간: ${data.timestamp}`,
      ),
    ),

    createElement("hr"),
    createElement("h3", null, "방명록 남기기 (Server Action 테스트)"),

    // ★ 핵심: action 속성에 서버 액션 처리 주소를 적습니다.
    // JS가 꺼져 있으면 이 주소로 POST 요청이 날아가고(페이지 이동),
    // JS가 켜져 있으면 handleSubmit이 가로채서(Intercept) 처리합니다.
    createElement(
      "form",
      {
        action: "/__action?id=addComment",
        method: "POST",
        onSubmit: handleSubmit,
      },
      createElement("input", {
        name: "author",
        placeholder: "이름",
        required: true,
      }),
      createElement("input", {
        name: "content",
        placeholder: "내용",
        required: true,
      }),
      createElement("button", { type: "submit" }, "등록"),
    ),
  );
}
