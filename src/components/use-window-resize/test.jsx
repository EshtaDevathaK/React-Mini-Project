import useWindowResize from ".";

export default function UseWindowResizeTest() {
  // 🍼 Baby: get size info
  // 🎤 Interview: destructure state object from custom hook
  const windowSize = useWindowResize();
  const { width, height } = windowSize;

  return (
    <div>
      <h1>Use Window resize Hook</h1>
      {/* 🍼 Baby: show width + height on screen */}
      {/* 🎤 Interview: re-renders whenever hook updates size */}
      <p>Width is {width}</p>
      <p>Height is {height}</p>
    </div>
  );
}
