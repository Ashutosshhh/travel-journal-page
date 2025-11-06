import Header from "./assets/components/Header";
import Entry from "./assets/components/Entry";
import data from "../public/Data";

export default function App(){
  const entryElement = data.map((entry)=>{
    return(
      <Entry 
        key = {entry.id}
        {...entry}
      />
    )
  })
  return (
    <>
      <Header />
      <main className="container">
        {entryElement}

      </main>

    </>
    

  );
}