import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// 예전 HashRouter 주소(/#/about)를 새 주소(/about)로 바꾼다.
// 라우터가 시작되기 전에 처리해서 홈 화면이 잠깐 보이지 않게 한다.
const { hash } = window.location;
if (hash.startsWith('#/')) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  window.history.replaceState(null, '', `${base}/${hash.replace(/^#\/+/, '')}`);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
