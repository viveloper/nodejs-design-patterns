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
  );
}
