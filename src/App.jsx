import ProfileCard from "./components/ProfileCard"
import "./App.css"

const isReal = (url) => url && url !== "#";

const profiles = [
  { name: "N Sai Advaith", role: "React Developer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=NSaiAdvaith", age: 22, bio: "An aspiring React developer in Full Stack development", isPresent: true, twitterLink: "https://x.com/advaith96956", linkedinLink: "https://www.linkedin.com/in/n-sai-advaith-165756251/", githubLink: "https://github.com/saiadvaith2004" },
  { name: "Arjun Sharma", role: "Full Stack Developer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=ArjunSharma", age: 23, bio: "Passionate about building scalable web applications", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Priya Reddy", role: "UI/UX Designer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaReddy", age: 24, bio: "Creative designer with a focus on user-centered design", isPresent: false, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Kiran Patel", role: "Backend Engineer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=KiranPatel", age: 25, bio: "Experienced in building robust backend systems", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Sneha Iyer", role: "Data Scientist", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaIyer", age: 23, bio: "Data enthusiast with a passion for machine learning", isPresent: false, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Rahul Mehta", role: "DevOps Engineer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=RahulMehta", age: 26, bio: "Specializes in CI/CD pipelines and cloud infrastructure", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Ananya Singh", role: "Mobile Developer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnanyaSingh", age: 22, bio: "Passionate about building mobile applications", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Vikram Nair", role: "Cybersecurity Analyst", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=VikramNair", age: 27, bio: "Dedicated to protecting digital assets and information", isPresent: false, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Divya Krishnan", role: "Cloud Architect", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=DivyaKrishnan", age: 28, bio: "Expert in designing and implementing cloud solutions", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null },
  { name: "Rohan Gupta", role: "Machine Learning Engineer", src: "https://api.dicebear.com/7.x/avataaars/svg?seed=RohanGupta", age: 24, bio: "Focused on developing intelligent machine learning models", isPresent: true, twitterLink: null, linkedinLink: null, githubLink: null }
]

function App() {
  return (
    <div style={{ background: '#080101', minHeight: '100vh', padding: '2rem' }}>
      <h1 className="heading" style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '600', color: '#f9f7f7', marginBottom: '2rem', letterSpacing: '1px' }}>
        My Team Members
      </h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        {profiles.map((profile, index) => (
          <ProfileCard key={index} {...profile} isReal={isReal} />
        ))}
      </div>
    </div>
  )
}

export default App