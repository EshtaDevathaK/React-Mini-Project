export default function User({ user }) {
  // 🎭 Another component: gets "user" details from parent

  // You must use the exact property names that GitHub provides (avatar_url, login, etc.), otherwise you’ll get undefined.
  // But after destructuring, you can rename them if you want, like: avatar_url : avatar
  const { avatar_url, followers, following, public_repos, name, login, created_at } = user;
  // 📦 Take out useful things from user

  const createdDate = new Date(created_at);
  // 📅 Convert joining date to real date


  return (
    <div className="user">
      {/* 🗂️ Box for user */}
      <div>
        <img src={avatar_url} className="avatar" alt="User" />
        {/* 🖼️ Show profile picture */}
      </div>
      <div className="name-container">
        <a href={`https://github.com/${login}`}>{name || login}</a>
        {/* 🔗SHOWS Link to profile | show name or login */}
        <p>
          User joined on{" "}
          {/* 📅 Show date nicely */}
          {`${createdDate.getDate()} ${createdDate.toLocaleString("en-us", {
            month: "short",
          })} ${createdDate.getFullYear()}`}
        </p>
      </div>

      
      <div className="profile-info">
        <div>
          <p>Public Repos</p>
          <p>{public_repos}</p>
        </div>
        <div>
          <p>Followers</p>
          <p>{followers}</p>
        </div>
        <div>
          <p>Following</p>
          <p>{following}</p>
        </div>
      </div>
    </div>
  );
}
