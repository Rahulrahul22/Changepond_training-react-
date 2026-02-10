import { render, screen } from '@testing-library/react';
import App from './App';
import SumComp from './components/SumComp';
import GreetComp from './components/GreetComp';

// test('renders learn react link', () => {
//   render(<App />);
//   const linkElement = screen.getByText(/learn react/i);
//   expect(linkElement).toBeInTheDocument();
// });



test("click event test case",()=>{
  render(<App/>);
  const btn = screen.getByRole("button");
  fireEvent.click(btn);
  expect(screen.getByText("updated data")).toBeInTheDocument();
})




// describe("UI test case group",()=>{
//   test("test case1",()=>{ 
//     render(<GreetComp/>);
//     const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("name","username",);
//   })

//   test("test case2",()=>{ 
//      render(<GreetComp/>);
//   const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("id","userid",);
//   })
//   describe("Nested test case group",()=>{
//   test("test case",()=>{ 
//      render(<GreetComp/>);
//   const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("id","userid",);
//   })
// })
//   test("test case3",()=>{ 
//     render(<GreetComp/>);
//     const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("name","username",);
//   })

// describe("Api test case group",()=>{
//   test("test case4",()=>{ 
//      render(<GreetComp/>);
//   const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("id","userid",);
//   })
//   test("test case5",()=>{ 
//     render(<GreetComp/>);
//     const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("name","username",);
//   })

//   test("test case6",()=>{ 
//      render(<GreetComp/>);
//   const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toHaveAttribute("id","userid",);
//   })
// })
// })
// test("check addittion of two number",()=>{
//   expect (SumComp(10,20)).toBe(30)
// });
// test("Check Title ",()=>{
//   render(<GreetComp/>);
//   const name= screen.getByText("Good Afternoon All My Dear Friends");
//   expect(name).toBeInTheDocument();
// })

// test("Check Title ",()=>{
//   render(<GreetComp/>);
//   const name= screen.getByTitle("Spiderman");
//   expect(name).toBeInTheDocument();
// })
// test("Check Title ",()=>{
//   render(<GreetComp/>);
//   const name= screen.getByRole("textbox");
//   expect(name).toBeInTheDocument();
//   const placehold=screen.getByPlaceholderText("Enter user name");
//   expect(placehold).toBeInTheDocument();
//   expect(placehold).toHaveAttribute("name","username",);
//   expect(placehold).toHaveAttribute("id","userid",);
// })
