import { Project } from "./types";

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Security Log Analyzer",
    description: {
      pt: "Ferramenta CLI desenvolvida em Python para análise automatizada de logs de servidor, detectando padrões de força bruta e anomalias de acesso.",
      en: "CLI tool developed in Python for automated server log analysis, detecting brute-force patterns and access anomalies."
    },
    technologies: ["Python", "Regex", "Linux", "CyberSec"],
    githubUrl: "https://github.com/seuuser/log-analyzer",
    featured: true
  },
  {
    id: "2",
    title: "Secure Auth System",
    description: {
      pt: "Sistema de autenticação robusto implementando JWT, criptografia AES-256 e proteção contra SQL Injection e XSS.",
      en: "Robust authentication system implementing JWT, AES-256 encryption, and protection against SQL Injection and XSS."
    },
    technologies: ["Node.js", "TypeScript", "Next.js", "OWASP"],
    githubUrl: "https://github.com/seuuser/auth-system",
    liveUrl: "https://auth-demo.vercel.app",
    featured: true
  },
  {
    id: "3",
    title: "File Type Identifier",
    description: {
      pt: "Ferramenta desenvolvida em Python que utiliza análise de Magic Bytes para identificação forense de arquivos, detectando extensões falsas e cabeçalhos manipulados.",
      en: "Python-based tool utilizing Magic Bytes analysis for forensic file identification, detecting spoofed extensions and manipulated headers."
    },
    technologies: ["Python", "Binary Analysis", "Forensics", "CyberSec"],
    githubUrl: "https://github.com/PedroSct/file-type-identifier",
    featured: true
  }
];