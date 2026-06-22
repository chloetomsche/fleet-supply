function Footer() {
  return (
    <div className="bg-[#DC2126] px-6 py-6 text-white mt-36 flex flex-col items-center gap-10">
      <div className="flex justify-center gap-60 ">
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl text-white">FLEET SUPPLY</h1>
          <p>Farm & Ranch</p>
          <p>Promotions</p>
          <p>Services</p>
          <p>About Us</p>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl text-white">HELP</h1>
          <p>Contact Us</p>
          <p>Terms and Conditions</p>
          <p>Privacy Policy</p>
          <p>Cookie Policy</p>
        </div>
        <div>
          <h1 className="text-2xl text-white">CONNECT</h1>
          <p>Locations</p>
          <p>Facebook</p>
          <p>Email Sign-up</p>
        </div>
      </div>

      <div className="w-2xl h-1 bg-white"></div>

      <div>
        <p>©2026 FLEET SUPPLY. All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
