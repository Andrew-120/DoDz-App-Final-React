import Add from "../../../components/posts/Add";
import PostList from "../../../components/posts/PostList";
import ProfileCard from "../../../components/profile/ProfileCard";


export default function Profile() {
  return (
    <>
      <Add/>
      <ProfileCard/>
      <PostList isHome={false}/>
    </>
  )
}
