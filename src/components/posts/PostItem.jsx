import { Avatar, Card } from "flowbite-react";
import { AiFillLike } from "react-icons/ai";
import { FaShare, FaComment } from "react-icons/fa";
import { Link } from "react-router-dom";
import CommentPostHeader from "./CommentPostHeader";
import AddComment from "./AddComment";
import { Helmet } from "react-helmet";

export function PostItem({ post, showAllComments = false }) {
  const { _id, body, image, user, createdAt, comments } = post;

  return (
    <>
      <Helmet>
        <title>DoDz - Post</title>
        <meta name="description" content="View and share posts on DoDz" />
      </Helmet>
      <Card>
        <CommentPostHeader
          user={{ ...user, createdAt, body }}
          mediaId={_id}
          isComment={false}
        />

        {image && <img src={image} alt={body} />}

        <footer className="flex items-center justify-between">
          <AiFillLike />

          <div className="flex gap-4">
            <FaComment />
            {comments && comments.length}
          </div>

          <Link to={`/Posts/${_id}`} className="text-blue-500 hover:underline">
            <FaShare />
          </Link>
        </footer>

        {comments &&
          comments.length > 0 &&
          (showAllComments ? (
            <>
              {comments.map((comment) => (
                <CommentPostHeader key={comment._id} comment={comment} />
              ))}
            </>
          ) : (
            <>
              <CommentPostHeader comment={comments[comments.length - 1]} />
            </>
          ))}

        <AddComment post={_id} />
      </Card>
    </>
  );
}
