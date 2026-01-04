import { useState } from "react";
import NewProject from "./component/NewProject";
import ProjectSidebar from "./component/ProjectSideBar";
import NoProjectSelected from "./component/NoProjectSelected";
function App() {
  const [addProject,SetAddProject]= useState(false)

    function handleAdd(){
        SetAddProject(true)
    }
  return (
    <main className="h-screen my-8 flex gab-8">
      <ProjectSidebar handleAdd={handleAdd}/>
      <NoProjectSelected />
    </main>
  );
}

export default App;
