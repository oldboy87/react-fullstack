// export default function MyMap() {
//   return (
//     <>
//       <div id="map-div">
//         <img src="https://cartographart.com/lidar/london_orth_3k.jpg" />
//         <div className="contestant-marker" id="contestant-test01"></div>
//       </div>
//       <div id="map-div-b">
//         <img src="https://cartographart.com/lidar/london_orth_3k.jpg" />
//         <div className="contestant-marker" id="contestant-test01"></div>
//       </div>
//     </>
//   );
// }

export default function MyMap() {
  return (
    <>
      <div id="map-div">
        <div id="map-div-child">
          <img src="https://cartographart.com/lidar/london_orth_3k.jpg" />
          <div className="contestant-marker" id="contestant-test01">
            <img src="https://static0.pocketlintimages.com/wordpress/wp-content/uploads/129907-apps-news-honda-s-latest-asimo-robot-can-now-run-5-6-mph-and-even-predict-your-behaviour-image1-o7b2wn9prx.png" />
          </div>
        </div>
      </div>
      <div id="map-div-b">
        <div id="map-div-b-child">
          <img src="https://cartographart.com/lidar/london_orth_3k.jpg" />
          <div className="contestant-marker" id="contestant-test02">
            <img src="https://static0.pocketlintimages.com/wordpress/wp-content/uploads/129907-apps-news-honda-s-latest-asimo-robot-can-now-run-5-6-mph-and-even-predict-your-behaviour-image1-o7b2wn9prx.png" />
          </div>
        </div>
      </div>
    </>
  );
}
