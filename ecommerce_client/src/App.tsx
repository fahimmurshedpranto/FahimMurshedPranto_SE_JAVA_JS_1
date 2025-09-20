import CommonLayout from "./components/Layout/CommonLayout";
import { Outlet } from "react-router";

const App = () => {
  return (
    <div>
      <CommonLayout>
        <Outlet />
      </CommonLayout>
    </div>
  );
};

export default App;
