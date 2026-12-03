function EmployeeProfile({name, position="Staff",department , employmentType}) {
    return (
        <>
            <h1>{name}</h1>
            <h2>{position}</h2>
            <h3>{department}</h3>
            <h4>{employmentType}</h4>
        </>
    )
}
export default EmployeeProfile;