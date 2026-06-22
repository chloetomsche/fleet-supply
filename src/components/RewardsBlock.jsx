import FleetRewards from "../assets/images/fleetrewards.jpg";

function RewardsBlock() {
  return (
    <>
      <div className="flex justify-center gap-24 items-center mt-20 mb-50 h-96 bg-gradient-to-br from-[#FF3B3F] via-[#DC2126] to-[#8B0000] text-white px-4 py-4">
        <div>
          <img src={FleetRewards} className="w-80 cursor-pointer" />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-2 justify-center">
            <h1 className="fugaz-one-regular text-7xl font-medium">$5</h1>
            <h1 className="fugaz-one-regular text-3xl font-medium">
              OFF COUPON WHEN YOU VERIFY YOUR ACCOUNT!
            </h1>
          </div>
          <p className="underline cursor-pointer">Join Today!</p>
        </div>
      </div>
    </>
  );
}

export default RewardsBlock;
