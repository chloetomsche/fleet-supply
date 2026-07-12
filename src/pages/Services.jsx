import StoresGrid from "../components/StoresGrid.jsx";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";

function Services() {
  return (
    <div className="flex flex-col gap-20">
      <div className="flex flex-col gap-2 mt-15 ml-10">
        <h1 className="font-medium text-[#DC2126] fugaz-one-regular text-5xl ">
          SERVICES
        </h1>
        <p className="font-medium">Note: Services vary by location</p>
      </div>

      <AnimateOnScroll>
        <StoresGrid />
      </AnimateOnScroll>
    </div>
  );
}
export default Services;
