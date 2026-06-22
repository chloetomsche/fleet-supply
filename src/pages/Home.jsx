import SlideShow from "../components/SlideShow.jsx";
import Welcome from "../components/Welcome.jsx";
import Brands from "../components/Brands.jsx";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";
import RewardsBlock from "../components/RewardsBlock.jsx";
import FilterBar from "../components/FilterBar.jsx";
import SalesDisplay from "../components/SalesDisplay.jsx";

function Home({ setPage }) {
  return (
    <>
      <div>
        <FilterBar />

        <SalesDisplay />

        <AnimateOnScroll>
          <Welcome />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <RewardsBlock />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <Brands />
        </AnimateOnScroll>

        {/* <AnimateOnScroll>
          <RewardsBlock />
        </AnimateOnScroll> */}
      </div>
    </>
  );
}

export default Home;
