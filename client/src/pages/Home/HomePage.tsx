import colors from "../../config/colors";

const HomePage = () => {
  return (
    <>
      <h1 className="text-4xl font-bold" style={{ color: colors.primary }}>
        Dashboard
      </h1>
      <p style={{ color: "black" }}>Welcome back!</p>
    </>
  );
};

export default HomePage;
