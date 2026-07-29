import { ArrowRight } from "lucide-react"
import { HexagonLogo } from "./HexagonLogo"

export default function IntegrationSection() {
  const integrations = [
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", x: -240, y: -200 },
    { name: "Terraform", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg", x: -120, y: -224 },
    { name: "Google Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", x: 40, y: -232 },
    { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", x: 176, y: -208 },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", x: 264, y: -144 },
    { name: "GitLab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg", x: 280, y: -40 },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", x: 272, y: 80 },
    { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg", x: 200, y: 176 },
    { name: "ArgoCD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-original.svg", x: 80, y: 224 },
    { name: "CircleCI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/circleci/circleci-plain.svg", x: -64, y: 216 },
    { name: "Opsgenie", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/opsgenie.svg", x: -192, y: 168 },
    { name: "Slack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg", x: -264, y: 64 },
    { name: "Microsoft Teams", icon: "https://cdn.worldvectorlogo.com/logos/microsoft-teams-1.svg", x: -280, y: -48 },
    { name: "PagerDuty", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pagerduty.svg", x: -160, y: -112 },
    { name: "Elasticsearch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg", x: 0, y: -150 },
    { name: "CloudWatch", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazoncloudwatch.svg", x: 144, y: -96 },
    { name: "Loki", icon: "https://cdn.worldvectorlogo.com/logos/grafana.svg", x: 176, y: 16 },
    { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg", x: 112, y: 112 },
    { name: "Prometheus", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg", x: -32, y: 120 },
    { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg", x: -144, y: 48 },
    { name: "Postgres", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", x: -224, y: -144 }
  ];

  return (
    <section className="w-full bg-[#000] py-12 lg:py-16 relative z-10 overflow-hidden">
      
      {/* Full-Section Background Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-100"
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          backgroundPosition: '-1px -1px',
          maskImage: 'radial-gradient(circle at 75% 50%, black 15%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 75% 50%, black 15%, transparent 80%)'
        }}
      ></div>

      <div className="max-w-[1440px] mx-auto px-8 lg:px-4 flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-24 relative z-10">
        
        {/* Left Content */}
        <div className="flex-1 w-full max-w-[500px] lg:mt-12">
          <h2 className="text-[3rem] md:text-[4.5rem] font-bold tracking-tighter text-white mb-6 leading-none">
            Integration
          </h2>
          <h3 className="text-xl md:text-2xl font-medium text-white mb-6">
            Works with your entire stack
          </h3>
          <p className="text-[#a1a1aa] text-lg leading-relaxed mb-10">
            Connect once — no agents to install, no rip-and-replace. Production-ready in under 30 minutes.
          </p>
          
          <div className="flex items-center gap-5 mb-8 opacity-70">
            {integrations.slice(0, 7).map((int, i) => (
              <img key={i} src={int.icon} alt={int.name} className={`w-6 h-6 grayscale hover:grayscale-0 transition-all cursor-pointer ${['GitHub', 'Opsgenie', 'PagerDuty', 'CloudWatch'].includes(int.name) ? 'invert' : ''}`} />
            ))}
          </div>

          <a href="#" className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors">
            Discover all integrations <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Right Content - Orbit Graphic */}
        <div className="flex-1 w-full relative min-h-[400px] lg:min-h-[500px] flex items-center justify-center">


          {/* Central Logo */}
          <div className="relative z-10 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] text-white">
            <HexagonLogo className="w-20 h-20" />
          </div>

          {/* Scattered Orbiting Icons */}
          {integrations.map((int, i) => {
            const floatClass = `animate-float-${(i % 3) + 1}`;
            const delay = `${i * 0.3}s`;

            return (
              <div 
                key={i}
                className="absolute z-20"
                style={{ 
                  transform: `translate(calc(-50% + ${int.x}px), calc(-50% + ${int.y}px))`,
                  top: '50%',
                  left: '50%'
                }}
              >
                {/* Floating wrapper */}
                <div 
                  className={`w-14 h-14 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer hover:border-white/30 ${floatClass}`}
                  style={{ animationDelay: delay }}
                >
                  <img src={int.icon} alt={int.name} className={`w-7 h-7 ${['GitHub', 'Opsgenie', 'PagerDuty', 'CloudWatch'].includes(int.name) ? 'invert opacity-90' : ''}`} />
                </div>
              </div>
            )
          })}
          
        </div>
      </div>
    </section>
  )
}
