

type UserDetailsPageProps={
    params:Promise<{id:string}>
}

const UserDetailsPage = async ({params}:UserDetailsPageProps) => {
  
    const {id}=await params
  
    return (
    <div>
      <h2>Details of user # {id}</h2>


    </div>
  )
}

export default UserDetailsPage
