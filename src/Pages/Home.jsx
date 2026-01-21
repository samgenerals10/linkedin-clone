import LeftSidebar from "../Components/LeftSidebar/LeftSidebar";
import Feed from "../Components/Feed/Feed";
import RightSidebar from "../Components/RightSidebar/RightSidebar";

const Home = () => {
  return (
    <div className="bg-[#f3f2ef] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-3 md:grid-cols-12 gap-6">
        {/* Left */}
        <aside className="md:col-span-3">
          <LeftSidebar />
        </aside>

        {/* Middle */}
        <main className="md:col-span-6">
          <Feed />
        </main>

        {/* Right */}
        <aside className="md:col-span-3">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default Home;
