import EmployeeProfile from "./components/EmployeeProfile";

function App() {
  return (
    <>
      <EmployeeProfile name="David" position="Staff" department="General" employmentType="Full-time" />
      
      <EmployeeProfile name="Vincent" position="Staff" department="General" employmentType="Part-time" />
      
      <EmployeeProfile name="Esther" position="Staff" department="General" employmentType="Full-time"/>
    </>
  )
}
export default App;