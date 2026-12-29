import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { BASENAME } from './basename';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const app = (
  <React.StrictMode>
    <BrowserRouter basename={BASENAME}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  // 빌드 때 본문까지 만들어 둔 페이지: 있는 HTML에 동작만 연결
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  // 개발 서버와 404.html: 처음부터 그리기
  ReactDOM.createRoot(rootElement).render(app);
}
