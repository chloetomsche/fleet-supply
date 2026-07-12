import GreenHouseImg from "../assets/images/greenhouse.jpg";

function Promotions() {
  return (
    <>
      <div className="flex flex-col items-center justify-center m-auto bg-`${}` py-10 px-4 w-7xl">
        <p className="text-sm mb-4 italic">
          Note: Promotions are only available in-store
        </p>

        <div className="flex flex-col items-center w-full max-w-2xl gap-4">
          <h1 className="text-[150px] fugaz-one-regular  font-medium text-[#DC2126]">
            GREENHOUSE
          </h1>

         
          <h1
            className="text-8xl font-black text-pink-600 text-center"
            
          >
            50% OFF
          </h1>

        
          <div className="bg-pink-700 w-full text-center py-3 px-6">
            <h2 className="text-white text-3xl font-black tracking-wide">
              STARTING JUNE 8TH
            </h2>
          </div>

          
          <div className="flex w-full gap-4 mt-2">
           
            <div className="flex-1 bg-pink-100 border-4 border-pink-300 flex flex-col items-center justify-center py-6 gap-2">
              {[
                "Annuals",
                "Perennials",
                "Baskets",
                "Planters",
                "Vegetables",
              ].map((item) => (
                <h2 key={item} className="text-2xl font-black text-gray-900">
                  {item}
                </h2>
              ))}
            </div>

            
            <div className="flex-1 flex flex-col gap-3">
              <div className="bg-pink-100 border-4 border-pink-300 flex flex-col items-center justify-center py-4 px-2 flex-1">
                <h2 className="text-xl font-black text-gray-900">ONLY AT</h2>
                {[
                  "Paynesville,",
                  "Long Prairie",
                  "Little Falls",
                  "Glencoe",
                ].map((loc) => (
                  <h2
                    key={loc}
                    className="text-2xl font-black text-gray-900 text-center"
                  >
                    {loc}
                  </h2>
                ))}
                <h2 className="text-xl font-bold text-gray-900 mt-1">
                  Store Locations
                </h2>
              </div>

              
              <div className="flex flex-col gap-2">
                {[
                  {
                    name: "PAYNESVILLE",
                    address: "Hwy. 55 West • 320-243-3556",
                  },
                  {
                    name: "LONG PRAIRIE",
                    address: "Hwy. 71 South • 320-732-6195",
                  },
                  {
                    name: "LITTLE FALLS",
                    address: "1800 1st Ave. NE • 320-632-9240",
                  },
                  {
                    name: "GLENCOE",
                    address: "Hwy. 212 - 3105 10th St. E. • 320-864-4304",
                  },
                ].map((store) => (
                  <div
                    key={store.name}
                    className="bg-green-400 border-2 border-green-600 text-center py-1 px-2"
                  >
                    <h3 className="font-black text-green-900 text-sm">
                      {store.name}
                    </h3>
                    <p className="text-green-900 text-xs">{store.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          
          <div className="bg-green-100 w-full px-4 py-3 text-center text-sm text-green-900 font-medium border-2 border-green-400">
            <p>
              <span className="font-black">Hours:</span> Monday–Friday
              8:00am–7:00pm; Saturday 8:00am–6:00pm; Sunday 10:00am–4:00pm
            </p>
            <p>
              <span className="font-black">Little Falls:</span> Monday–Saturday
              8:00am–8:00pm; Sunday 9:00am–5:00pm
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Promotions;
{
  /* <div className="flex flex-col">
<h1>Store Locations</h1>
<div className="flex flex-col gap-2">
  <h1>PAYNESVILLE</h1>
  <p>Hwy. 55 West -320-243-3556</p>
</div>

<div className="flex flex-col gap-2">
  <h1>LONG PRAIRIE</h1>
  <p>Hwy. 71 South -320-732-6195</p>
</div>

<div className="flex flex-col gap-2">
  <h1>LITTLE FALLS</h1>
  <p>1800 1st Ave. NE -320-632-9240</p>
</div>
<div className="flex flex-col gap-2">
  <h1>GLENCOE</h1>
  <p>Hwy. 212 - 3105 10th St. E. -320-864-4304</p>
</div>
</div> */
}
