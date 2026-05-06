interface UserIdPageProps {
  params: Promise<{userID : string}>
}

export default async function users({ params }: UserIdPageProps) {
    const { userID } = await params
  return <h1>UserId: {userID}</h1>;
}
