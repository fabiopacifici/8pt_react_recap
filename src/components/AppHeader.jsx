export default function AppHeader({logo}) {

  return (
    <header>
      <div className="logo">
        {logo}
      </div>
      <form className="searchbox">
        <input type="search" placeholder="Search .." />
        <button type="submit">Search</button>
      </form>
    </header>
  )
}