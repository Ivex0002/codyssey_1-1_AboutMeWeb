import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.tsx";

createRoot(document.getElementById("root")!).render(<App />);

// npm i react-router-dom zustand axios @tailwindcss/vite tailwindcss lucide-react framer-motion

// todo

// Projects
// 부드러운 스크롤 v
// 스크롤 애니메이션 v
// 스크롤 탑 버튼 v
// 페이지네이션 추가 v

// 폼 UX v
// Contact 섹션에 문의 폼이 존재한다. (이름, 이메일, 메시지)
// 필수값 검증이 존재한다. (빈 필드 제출 불가)
// 이메일 형식 검증이 존재한다.
// 에러 메시지가 입력 필드 근처에 표시된다.
// 제출 시 event.preventDefault()로 기본 동작을 방지하고, 성공 메시지를 표시한다.

// 네비게이션 스타일 변경
// 스크롤 60px 이상에서 네비게이션 배경색이 변경된다. (기준값은 자유 변경 가능하나 README에 명시)

// footer email 적절히 수정 v
// 현재는 a태그로 설정되어 있음
// => contact 컴포넌트로 이동

// 보너스 과제

// 프로젝트 필터링 v
// GitHub 프로젝트를 언어별로 필터링하는 버튼을 만든다. v
// array.filter() 활용 x
// 배열에서 필터를 걸지 않음
// 컴포넌트에서 매번 필터걸면 비용 증가
// 단순하게 현재 언어 목록만 추려서 스토어에 저장
// 현재 언어 목록에서 드롭다운으로 1개 선택
// 선택된 언어와 레포의 언어가 같은지만 확인
// 만약에 같다면 시각적 강조

// 타이핑 효과 v
// Hero 섹션에 타자기처럼 한 글자씩 나타나는 효과를 구현한다

// 폼 실제 전송 v
// Formspree 또는 EmailJS를 연동하여 실제 이메일을 전송한다.

// 시스템 다크 모드 감지 v
// prefers-color-scheme 미디어 쿼리로 시스템 설정을 감지한다. v
