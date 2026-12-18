export const skills = {
'Cloud computing':'AWS EC2, S3, IAM, VPC, Lambda, API Gateway, DynamoDB, CloudFront, Route 53, SQS, SNS, CloudWatch, AWS Bedrock',
'Containers & orchestration':'Docker, Docker Compose, Kubernetes, Helm, Minikube',
'CI/CD & automation':'Jenkins, GitHub Actions, Git, GitHub',
'Infrastructure as Code':'Terraform, Terraform Modules',
'GitOps & deployment':'Argo CD, Argo Events, Argo Rollouts',
'Monitoring & security':'Prometheus, Grafana, ELK Stack, OWASP ZAP',
'Programming & development':'Python, Java, JavaScript, SQL, Node.js, React, FastAPI'}
export const projects = [
['Cloud Resume Challenge','Cloud','I deployed a résumé site on AWS with a serverless visitor counter and automated updates through GitHub Actions.','AWS S3, CloudFront, Route 53, ACM, Lambda, DynamoDB, GitHub Actions','Route 53|CloudFront|S3','resume-website'],
['NovaPay · Zero-downtime CI/CD','Automation','I added health and readiness endpoints, version tracking and automated tests. The release pipeline cut manual deployment time from 30 minutes to under five.','Node.js, Express, Docker, Jenkins, GitHub Actions, Jest','Jenkins|Jest|Docker'],
['Production-ready Docker platform','Containers','I routed authentication, notification, order and product services through NGINX and monitored container health in Grafana.','Docker, Docker Compose, NGINX, Prometheus, Grafana','NGINX|Services|Metrics','docker-projects/tree/HEAD/17-docker-production-platform'],
['Kubernetes projects','Containers','I deployed workloads, configured service networking and diagnosed pending pods, resource shortages and file system errors.','Kubernetes, YAML, Deployments, Services, ConfigMaps, Secrets, Minikube','Service|Pods|Config','kubernetes-projects'],
['Terraform infrastructure automation','Cloud','I built reusable Terraform modules to provision AWS networks, compute, security groups and storage.','Terraform, AWS, EC2, VPC, Security Groups, S3','Modules|Plan|AWS','terraform-practice'],
['Helm chart deployment','Containers','I templated and linted reusable Helm charts, deployed them to Kubernetes and practiced upgrades and rollbacks.','Kubernetes, Helm','Chart|Lint|Release','kubernetes-projects/tree/HEAD/project08-helm-reusable-chart'],
['Prometheus & Grafana monitoring','Automation','I configured Prometheus to scrape application and infrastructure metrics and built Grafana dashboards to inspect them.','Prometheus, Grafana, Docker','Docker|Scrape|Grafana','docker-projects/tree/HEAD/13-prometheus-grafana-monitoring'],
['CloudReady','Automation','I built a readiness analyzer that checks system resources and finds missing tools including Docker, Git, Python, Node.js, kubectl and Terraform.','React, Vite, Python, FastAPI, psutil, Windows, WSL2, Linux','psutil|FastAPI|React'],
['AI DevOps Assistant','AI','I connected an AI agent to DevOps tools through MCP so it can use tools while responding to engineering requests.','Python, OpenAI API, MCP, AI Agents, DevOps Tools','Agent|MCP|Tools','ai-devops-assistant']
]

