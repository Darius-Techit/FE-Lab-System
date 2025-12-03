// import { useState } from "react";
// import Card from "../../../../components/Card";
// import Typography from "../../../../components/Typography";
// import Tabs from "../../../../components/Tabs";


// const Material = () => {
//   const typeTabs = [
//     {
//       display: "A01",
//       state: "A01",
//       component: <A01 />,
//     },
//     {
//       display: "ColorManagement",
//       state: "color-management",
//       component: <ColorManagement />,
//     },
//   ];

//   const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);
//   return (
//     <div>
//       <Card>
//         <Typography
//           name={"TESTING PROCEDUCE"}
//           className={
//             "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
//           }
//         />
//         <Tabs
//           customClassNameTabs={"sm:!p-1"}
//           data={typeTabs}
//           active={typeChoose}
//           setActive={setTypeChoose}
//         />
//         {typeTabs.map((item, index) => (
//           <div key={index}>{item.state === typeChoose && item.component}</div>
//         ))}
//       </Card>
//     </div>
//   );
// };

// export default Material;
