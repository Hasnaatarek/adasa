import { Link } from "react-router-dom";

export default function BlogCard({ post, view }) {
  if (view == "grid"){
    return (
      <div className="col-lg-4">
        <article className={`overflow-hidden blog-card`}>
            <Link className="text-decoration-none" to={`/blog/${post.slug}`} >
              <div className="position-relative overflow-hidden">
                <img className="w-100 h-100" src={post.image} alt={post.title} />
                <div className="position-absolute latest-article-span rounded-pill">
                  <span className="fw-semibold text-white">{post.category}</span>
                </div>
                <div className=""></div>
              </div>
              <div className="p-4">
                <div className="text-neutral-500 d-flex gap-2 mb-2 font-14 d-flex align-items-center">
                  <span className="d-flex gap-1 justify-content-center align-items-center">
                    <i className="fa-regular fa-clock" />
                    {post.readTime}
                  </span>
                  <span className="circle-gray rounded-circle"></span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-white fw-bold font-20">{post.title}</h3>
                <p className="text-neutral-400 font-14">{post.excerpt}</p>
                <div className="auther-article pt-3 d-flex justify-content-between align-items-center">
                  <div className="d-flex gap-2 align-items-center">
                    <img className="auther-article-img" src={post.author.avatar} alt=""/>
                    <div className="">
                      <p className="text-white fw-medium font-14 m-0">
                        {post.author.name}
                      </p>
                      <p className="text-neutral-500 font-12 m-0">{post.author.role}</p>
                    </div>
                  </div>
                  <div className="rounded-circle d-flex justify-content-center align-items-center text-orange-500">
                    <i className="fa-solid fa-angle-left"></i>
                  </div>
                </div>
              </div>
            </Link>
        </article>
      </div>
    );
  }
  return (
    <div className="col-12">
      <article className="list-card overflow-hidden">
        <Link className="text-decoration-none" to={`/blog/${post.slug}`} >
          <div className="row">
            <div className="col-lg-4 p-0 overflow-hidden">
                <img className="h-100 w-100 object-fit-cover" src={post.image} alt={post.title} />
            </div>
            <div className="col-lg-8 p-0">
              <div className="adasa-card">
                <div className="d-flex gap-3 mb-3">
                  <span className="badge fw-semibold rounded-pill">
                    {post.category}
                  </span>
                  <span className="d-flex gap-1 justify-content-center align-items-center text-neutral-500 font-14">
                    <i className="fa-regular fa-clock" />
                    {post.readTime}
                  </span>
                  <span className="d-flex gap-1 justify-content-center align-items-center text-neutral-500 font-14">
                    <i className="fa-regular fa-calendar"></i>
                      {post.date}
                  </span>
                </div>
                <h3 className="text-white mb-3 fw-bold">{post.title}</h3>
                <p className="mb-4 text-neutral-400">{post.excerpt}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-2">
                    <img src={post.author.avatar} className="rounded-circle author-img" />
                    <div>
                      <span className="d-block text-white">
                        {post.author.name}
                      </span>
                      <span className="text-neutral-500 font-12">
                        {post.author.role}
                      </span>
                    </div>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="read-link d-flex justify-content-center align-items-center gap-2 text-decoration-none text-orange-500 fw-semibold">
                    اقرأ المقال <i className="fa-solid fa-arrow-left" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </article>
    </div>
  );
}