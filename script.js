//CATEGORIES OF DATA

const categories = {

    software: ["python","java","mern","frontend"],
    cloud: ["aws","azure","devops", "kubernetes", "gcp"],
    cybersecurity: [ "cyberanalyst","ethicalhacker",],
    networking: [ "networkengineer", "cloudnetwork", "sysadmin"],
    testing: [ "qa","automationtester","selenium"],
    design: [ "uiux", "productdesigner", "productmanager"],
    data: ["analyst","ai","ml"],
    mobile: ["android", "flutter"],
   
};


//COURSES DATA

const courses = {

    python: {
        title: "Python Developer",
        image: "images/python.jpg",
        roadmap: [
            { topic: "Python Basics", link: "https://docs.python.org/3/tutorial/" },
            { topic: "OOP Concepts", link: "https://realpython.com/python3-object-oriented-programming/" },
            { topic: "File Handling", link: "https://www.w3schools.com/python/python_file_handling.asp" },
            { topic: "SQL", link: "https://www.w3schools.com/sql/" },
            { topic: "Django", link: "https://www.djangoproject.com/start/" },
            { topic: "Projects", link: "https://github.com/topics/python-projects" }
        ]
    },

    java: {
        title: "Java Developer",
        image: "images/java.jpg",
        roadmap: [
            { topic: "Java Basics", link: "https://www.w3schools.com/java/" },
            { topic: "OOP", link: "https://www.javatpoint.com/java-oops-concepts" },
            { topic: "Collections", link: "https://www.geeksforgeeks.org/collections-in-java-2/" },
            { topic: "Exception Handling", link: "https://www.geeksforgeeks.org/exceptions-in-java/" },
            { topic: "JDBC", link: "https://www.geeksforgeeks.org/introduction-to-jdbc/" },
            { topic: "Spring Boot", link: "https://spring.io/projects/spring-boot" }
        ]
    },

    mern: {
        title: "MERN Stack Developer",
        image: "images/mern.jpg",
        roadmap: [
            { topic: "HTML", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { topic: "CSS", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { topic: "JavaScript", link: "https://javascript.info/" },
            { topic: "React", link: "https://react.dev/" },
            { topic: "Node.js", link: "https://nodejs.org/en/learn" },
            { topic: "MongoDB", link: "https://www.mongodb.com/docs/" }
        ]
    },

    frontend: {
        title: "Frontend Developer",
        image: "images/frontend.jpg",
        roadmap: [
            { topic: "HTML", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { topic: "CSS", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { topic: "JavaScript", link: "https://javascript.info/" },
            { topic: "Responsive Design", link: "https://www.w3schools.com/css/css_rwd_intro.asp" },
            { topic: "React", link: "https://react.dev/" }
        ]
    },

    analyst: {
        title: "Data Analyst",
        image: "images/analyst.jpg",
        roadmap: [
            { topic: "Excel", link: "https://support.microsoft.com/excel" },
            { topic: "SQL", link: "https://www.w3schools.com/sql/" },
            { topic: "Power BI", link: "https://learn.microsoft.com/power-bi/" },
            { topic: "Python", link: "https://docs.python.org/3/tutorial/" }
        ]
    },

    ai: {
        title: "AI Engineer",
        image: "images/ai.jpg",
        roadmap: [
            { topic: "Python", link: "https://docs.python.org/3/tutorial/" },
            { topic: "Machine Learning", link: "https://scikit-learn.org/stable/" },
            { topic: "Deep Learning", link: "https://www.tensorflow.org/" },
            { topic: "LLMs & Generative AI", link: "https://platform.openai.com/docs" }
        ]
    },

    ml: {
        title: "Machine Learning Engineer",
        image: "images/ml.jpg",
        roadmap: [
            { topic: "Python", link: "https://docs.python.org/3/tutorial/" },
            { topic: "Statistics", link: "https://www.khanacademy.org/math/statistics-probability" },
            { topic: "Machine Learning", link: "https://scikit-learn.org/stable/" },
            { topic: "Projects", link: "https://github.com/topics/machine-learning-project" }
        ]
    },

    android: {
        title: "Android Developer",
        image: "images/android.jpg",
        roadmap: [
            { topic: "Java/Kotlin", link: "https://developer.android.com/kotlin" },
            { topic: "Android Studio", link: "https://developer.android.com/studio" },
            { topic: "Layouts & UI", link: "https://developer.android.com/develop/ui/views/layout" },
            { topic: "Firebase", link: "https://firebase.google.com/docs" },
            { topic: "Deployment", link: "https://developer.android.com/distribute/console" }
        ]
    },

    flutter: {
        title: "Flutter Developer",
        image: "images/flutter.jpg",
        roadmap: [
            { topic: "Dart Basics", link: "https://dart.dev/guides" },
            { topic: "Flutter Widgets", link: "https://docs.flutter.dev/" },
            { topic: "State Management", link: "https://docs.flutter.dev/data-and-backend/state-mgmt" },
            { topic: "Firebase", link: "https://firebase.google.com/docs/flutter/setup" },
            { topic: "App Deployment", link: "https://docs.flutter.dev/deployment" }
        ]
    },
    aws: {
    title: "AWS Cloud Engineer",
    image: "images/aws.jpg",
    roadmap: [
        {topic:"Cloud Fundamentals", link:"https://aws.amazon.com/what-is-cloud-computing/"},
        {topic:"AWS Global Infrastructure", link:"https://aws.amazon.com/about-aws/global-infrastructure/"},
        {topic:"EC2", link:"https://docs.aws.amazon.com/ec2/"},
        {topic:"S3", link:"https://docs.aws.amazon.com/s3/"},
        {topic:"IAM", link:"https://docs.aws.amazon.com/iam/"},
        {topic:"VPC", link:"https://docs.aws.amazon.com/vpc/"},
        {topic:"CloudFormation", link:"https://docs.aws.amazon.com/cloudformation/"},
        {topic:"AWS Projects", link:"https://aws.amazon.com/getting-started/hands-on/"}
    ]
},
azure: {
    title: "Azure Cloud Engineer",
    image: "images/azure.jpg",
    roadmap: [
        {topic:"Azure Fundamentals", link:"https://learn.microsoft.com/azure/"},
        {topic:"Virtual Machines", link:"https://learn.microsoft.com/azure/virtual-machines/"},
        {topic:"Azure Storage", link:"https://learn.microsoft.com/azure/storage/"},
        {topic:"Azure Networking", link:"https://learn.microsoft.com/azure/networking/"},
        {topic:"Azure Security", link:"https://learn.microsoft.com/azure/security/"},
        {topic:"Azure Projects", link:"https://learn.microsoft.com/training/azure/"}
    ]
},
devops: {
    title: "DevOps Engineer",
    image: "images/devops.jpg",
    roadmap: [
        {topic:"Linux Basics", link:"https://linuxjourney.com/"},
        {topic:"Git & GitHub", link:"https://docs.github.com/en/get-started"},
        {topic:"Docker", link:"https://docs.docker.com/get-started/"},
        {topic:"Jenkins", link:"https://www.jenkins.io/doc/"},
        {topic:"CI/CD", link:"https://www.redhat.com/en/topics/devops/what-is-ci-cd"},
        {topic:"Kubernetes", link:"https://kubernetes.io/docs/tutorials/"}
    ]
},
kubernetes: {
    title: "Kubernetes Specialist",
    image: "images/kubernetes.jpg",
    roadmap: [
        {topic: "Linux & Networking Basics",link: "https://linuxjourney.com/"},
        {topic: "Docker Fundamentals",link: "https://docs.docker.com/get-started/"},
        {topic: "What is Kubernetes?", link: "https://kubernetes.io/docs/concepts/overview/"},
        {topic: "Kubernetes Architecture",link: "https://kubernetes.io/docs/concepts/architecture/"},
        {topic: "Pods, Deployments & Services",link: "https://kubernetes.io/docs/concepts/workloads/"},
        {topic: "ConfigMaps & Secrets",link: "https://kubernetes.io/docs/concepts/configuration/"},
        {topic: "Networking in Kubernetes",link: "https://kubernetes.io/docs/concepts/services-networking/"},
        {topic: "Helm (Package Manager)",link: "https://helm.sh/docs/"},
        {topic: "CI/CD with Kubernetes",link: "https://www.redhat.com/en/topics/devops/what-is-ci-cd"},
        {topic: "Kubernetes Projects",link: "https://github.com/topics/kubernetes-project"}
    ]
},
gcp: {
    title: "Google Cloud Engineer",
    image: "images/gcp.jpg",
    roadmap: [
        {topic: "Cloud Computing Basics",link: "https://cloud.google.com/learn/what-is-cloud-computing"},
        {topic: "Introduction to Google Cloud Platform",link: "https://cloud.google.com/docs/overview"},
        {topic: "GCP Account & Console Setup",link: "https://cloud.google.com/free"},
        {topic: "Compute Engine (VMs)",link: "https://cloud.google.com/compute/docs"},
        {topic: "Google Cloud Storage",link: "https://cloud.google.com/storage/docs"},
        {topic: "IAM (Identity & Access Management)",link: "https://cloud.google.com/iam/docs"},
        {topic: "VPC Networking in GCP",link: "https://cloud.google.com/vpc/docs"},
        {topic: "Cloud Functions (Serverless)",link: "https://cloud.google.com/functions/docs"},
        {topic: "GCP Projects & Certification Prep",link: "https://cloud.google.com/certification"},
        {topic: "Cloud SQL & Databases",link: "https://cloud.google.com/sql/docs"},
        {topic: "GCP DevOps Tools (Cloud Build, CI/CD)",link: "https://cloud.google.com/build/docs"},
        {topic: "Monitoring & Logging",link: "https://cloud.google.com/monitoring/docs"},
    ]
},
cyberanalyst: {
    title: "Cybersecurity Analyst",
    image: "images/cyber.jpg",
    roadmap: [
        {topic:"Networking Basics", link:"https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/entry/ccst-networking.html"},
        {topic:"Security Fundamentals", link:"https://www.cybrary.it/course/introduction-to-it-and-cybersecurity"},
        {topic:"Threat Analysis", link:"https://www.splunk.com/en_us/resources.html"},
        {topic:"SIEM Tools", link:"https://learn.microsoft.com/azure/sentinel/"},
        {topic:"Incident Response", link:"https://www.cisa.gov/topics/cyber-threats-and-advisories"}
    ]
},
ethicalhacker: {
    title: "Ethical Hacker",
    image: "images/hacker.jpg",
    roadmap: [
        {topic:"Networking", link:"https://www.netacad.com/courses/networking"},
        {topic:"Linux", link:"https://linuxjourney.com/"},
        {topic:"Web Security", link:"https://portswigger.net/web-security"},
        {topic:"OWASP Top 10", link:"https://owasp.org/www-project-top-ten/"},
        {topic:"Penetration Testing", link:"https://www.hackthebox.com/"}
    ]
},
networkengineer: {
    title: "Network Engineer",
    image: "images/network.jpg",
    roadmap: [
        {topic:"Networking Basics", link:"https://www.netacad.com/"},
        {topic:"TCP/IP", link:"https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"},
        {topic:"Routing", link:"https://www.cisco.com/c/en/us/products/routers/"},
        {topic:"Switching", link:"https://www.cisco.com/c/en/us/products/switches/"},
        {topic:"Network Security", link:"https://www.fortinet.com/resources/cyberglossary/network-security"}
    ]
},
cloudnetwork: {
    title: "Cloud Network Engineer",
    image: "images/cloudnetwork.jpg",
    roadmap: [
        {topic: "Networking Basics (OSI Model)",link: "https://www.cloudflare.com/learning/ddos/glossary/osi-model/"},
        {topic: "TCP/IP Fundamentals",link: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"},
        {topic: "Subnetting & IP Addressing",link: "https://www.practicalnetworking.net/stand-alone/subnetting-mastery/"},
        {topic: "Routing & Switching Basics",link: "https://www.cisco.com/c/en/us/products/routers/what-is-routing.html"},
        {topic: "Cloud Networking Basics",link: "https://cloud.google.com/vpc/docs"},
        {topic: "AWS VPC Networking",link: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"},
        {topic: "Azure Virtual Network (VNet)",link: "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview"},
        {topic: "Load Balancers",link: "https://www.nginx.com/resources/glossary/load-balancing/"},
        {topic: "DNS & CDN",link: "https://www.cloudflare.com/learning/dns/what-is-dns/"},
        {topic: "Network Security (Firewalls, VPN)",link: "https://www.fortinet.com/resources/cyberglossary/network-security"},
        {topic: "Monitoring & Troubleshooting",link: "https://www.solarwinds.com/network-performance-monitoring"},
        {topic: "Cloud Networking Projects",link: "https://github.com/topics/cloud-networking"}
    ]
},
sysadmin: {
    title: "System Administrator",
    image: "images/sysadmin.jpg",
    roadmap: [
        {topic: "Operating System Basics (Linux & Windows)",link: "https://linuxjourney.com/"},
        {topic: "Linux Command Line",link: "https://ubuntu.com/tutorials/command-line-for-beginners"},
        {topic: "User & Permission Management",link: "https://www.redhat.com/sysadmin/linux-permissions"},
        {topic: "File Systems & Storage",link: "https://www.geeksforgeeks.org/file-system-in-operating-system/"},
        {topic: "Networking Basics for Admins",link: "https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html"},
        {topic: "Server Management",link: "https://www.digitalocean.com/community/tutorials"},
        {topic: "Active Directory (Windows Server)",link: "https://learn.microsoft.com/en-us/windows-server/identity/active-directory-domain-services"},
        {topic: "Backup & Recovery",link: "https://www.veeam.com/blog/backup-recovery-best-practices.html"},
        {topic: "Shell Scripting",link: "https://linuxconfig.org/bash-scripting-tutorial-for-beginners"},
        {topic: "Monitoring Systems",link: "https://www.zabbix.com/documentation/current/manual/introduction"},
        {topic: "Cloud Integration for SysAdmin",link: "https://aws.amazon.com/what-is-cloud-computing/"},
        {topic: "Real-time SysAdmin Projects",link: "https://github.com/topics/system-administration"}
    ]
},
qa: {
    title: "QA Engineer",
    image: "images/qa.jpg",
    roadmap: [
        {topic:"Software Testing Basics", link:"https://www.guru99.com/software-testing.html"},
        {topic:"Manual Testing", link:"https://www.softwaretestinghelp.com/manual-testing-tutorial-1/"},
        {topic:"Bug Reporting", link:"https://www.atlassian.com/software/jira"},
        {topic:"Test Cases", link:"https://www.geeksforgeeks.org/test-case-template/"}
    ]
},

selenium: {
    title: "Selenium Automation Tester",
    image: "images/selenium.jpg",
    roadmap: [
        {topic: "Manual Testing Basics",link: "https://www.guru99.com/manual-testing.html"},
        {topic: "Software Testing Fundamentals",link: "https://www.guru99.com/software-testing.html"},
        {topic: "Java Basics for Selenium",link: "https://www.w3schools.com/java/"},
        {topic: "Introduction to Selenium WebDriver",link: "https://www.selenium.dev/documentation/webdriver/"},
        {topic: "Locators in Selenium",link: "https://www.selenium.dev/documentation/webdriver/elements/locators/"},
        {topic: "Handling Web Elements",link: "https://www.selenium.dev/documentation/webdriver/elements/"},
        {topic: "TestNG Framework",link: "https://testng.org/doc/"},
        {topic: "Page Object Model (POM)",link: "https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/"},
        {topic: "Automation Framework Design",link: "https://www.browserstack.com/guide/automation-framework"},
        {topic: "Handling Alerts, Frames & Windows",link: "https://www.selenium.dev/documentation/webdriver/interactions/alerts/"},
        {topic: "Maven & Project Setup", link: "https://maven.apache.org/guides/"},
        {topic: "CI/CD Integration", link: "https://www.redhat.com/en/topics/devops/what-is-ci-cd"},
        {topic: "Real-time Selenium Projects",link: "https://github.com/topics/selenium-project"}
    ]
},
automationtester: {
    title: "Automation Test Engineer",
    image: "images/automation.jpg",
    roadmap: [
        {topic: "Manual Testing Concepts",link: "https://www.guru99.com/manual-testing.html"},
        {topic: "Automation Testing Basics",link: "https://www.guru99.com/automation-testing.html"},
        {topic: "Selenium WebDriver",link: "https://www.selenium.dev/documentation/webdriver/"},
        {topic: "Java Programming for QA",link: "https://www.w3schools.com/java/"},
        {topic: "TestNG Framework", link: "https://testng.org/doc/"},
        {topic: "API Testing (Postman)",link: "https://learning.postman.com/docs/getting-started/introduction/"},
        {topic: "Cucumber BDD Framework",link: "https://cucumber.io/docs/guides/overview/"},
        {topic: "Page Object Model (POM)",link: "https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/"},
        {topic: "Git & GitHub for QA",link: "https://docs.github.com/en/get-started"},
        {topic: "CI/CD Integration",link: "https://www.redhat.com/en/topics/devops/what-is-ci-cd"},
        {topic: "Real Time Automation Projects",link: "https://github.com/topics/test-automation"}
    ]
},
uiux: {
    title: "UI/UX Designer",
    image: "images/uiux.jpg",
    roadmap: [
        {topic:"Design Principles", link:"https://www.interaction-design.org/literature/topics/design-principles"},
        {topic:"Wireframing", link:"https://www.figma.com/resource-library/what-is-wireframing/"},
        {topic:"Figma", link:"https://help.figma.com/"},
        {topic:"Prototyping", link:"https://help.figma.com/hc/en-us/articles/360040314193"},
        {topic:"User Research", link:"https://www.nngroup.com/articles/which-ux-research-methods/"}
    ]
},
productmanager: {
    title: "Product Manager",
    image: "images/productmanager.jpg",
    roadmap: [
        {topic:"Product Strategy", link:"https://www.atlassian.com/agile/product-management"},
        {topic:"Market Research", link:"https://www.qualtrics.com/experience-management/research/market-research/"},
        {topic:"Agile Methodology", link:"https://www.atlassian.com/agile"},
        {topic:"Roadmapping", link:"https://www.productplan.com/learn/product-roadmap-guide/"},
        {topic:"Stakeholder Management", link:"https://www.pmi.org/learning/library/stakeholder-management-task-project-success-7736"}
    ]
},
productdesigner: {
    title: "Product Designer",
    image: "images/productdesigner.jpg",
    roadmap: [
        {topic: "Design Fundamentals",link: "https://www.interaction-design.org/literature/topics/design-principles"},
        {topic: "UI vs UX Basics", link: "https://www.nngroup.com/articles/ui-vs-ux/"},
        {topic: "User Research",link: "https://www.nngroup.com/articles/which-ux-research-methods/"},
        {topic: "Wireframing Basics",link: "https://www.figma.com/resource-library/what-is-wireframing/"},
        {topic: "Figma Tools",link: "https://help.figma.com/hc/en-us/categories/360002051613"},
        {topic: "Prototyping",link: "https://www.figma.com/prototyping/"},
        {topic: "Design Systems",link: "https://www.nngroup.com/articles/design-systems-101/"},
        {topic: "Interaction Design",link: "https://www.interaction-design.org/literature/topics/interaction-design"},
        { topic: "Product Thinking", link: "https://www.productplan.com/glossary/product-thinking/"},
        {topic: "Usability Testing",link: "https://www.nngroup.com/articles/usability-testing-101/"},
        {topic: "Case Study Building",link: "https://www.uxfolio.com/blog/how-to-write-ux-case-study/"},
        {topic: "Portfolio Creation",link: "https://www.behance.net/"}
    ]
}

};

// SHOW COURSES


function showCategory(category) {

    const courseSection =
        document.getElementById("courseSection");

    courseSection.innerHTML = "";

    categories[category].forEach(course => {

        courseSection.innerHTML += `

        <div class="course-card"
             onclick="showRoadmap('${course}')">

            <img src="${courses[course].image}">

            <div class="course-card-content">

                <h3>
                    ${courses[course].title}
                </h3>

                <p>
                    Click to View Roadmap
                </p>

            </div>

        </div>

        `;
    });

  setTimeout(() => {

    const target = document.getElementById("coursesArea");

    if (target) {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

}, 0);
    
}

// SHOW ROADMAP


function showRoadmap(courseId) {

    const course = courses[courseId];

    let html = `

    <div class="roadmap-card">

        <h2>
            ${course.title} Roadmap
        </h2>

        <div class="course-progress">

            <div class="course-progress-container">

                <div
                    id="courseProgressBar"
                    class="course-progress-bar">
                </div>

            </div>

            <p id="courseProgressText">
                0% Completed
            </p>

        </div>

    `;

    course.roadmap.forEach((item, index) => {

        html += `

        <div class="roadmap-item">

            <div class="left-side">

                <input
                    type="checkbox"
                    class="roadmap-check"
                    data-course="${courseId}"
                    data-index="${index}"
                    onchange="updateCourseProgress('${courseId}')">

                <span class="topic-name">
                    ${item.topic}
                </span>

            </div>

            <a
                href="${item.link}"
                target="_blank"
                class="learn-btn"
            >
                Learn →
            </a>

        </div>

        `;
    });

    html += `

        <div id="congratsMessage"></div>

    </div>

    `;

  document
    .getElementById("roadmapSection")
    .innerHTML = html;

loadProgress(courseId);

document.getElementById("roadmapArea")
    .scrollIntoView({ behavior: "smooth" });
}


//UPDATE PROGRESS


function updateCourseProgress(courseId) {

    const checks =
        document.querySelectorAll(".roadmap-check");

    const total = checks.length;

    let completed = 0;

    let progressData = [];

    checks.forEach(check => {

        progressData.push(check.checked);

        if(check.checked){
            completed++;
        }
    });

    localStorage.setItem(
        courseId,
        JSON.stringify(progressData)
    );

    const percent =
        Math.round((completed / total) * 100);

    document.getElementById(
        "courseProgressBar"
    ).style.width = percent + "%";

    document.getElementById(
        "courseProgressText"
    ).innerText = percent + "% Completed";

    let completedCourses =
        JSON.parse(
            localStorage.getItem("completedCourses")
        ) || [];

    if(percent === 100){

        if(!completedCourses.includes(courseId)){

            completedCourses.push(courseId);

            localStorage.setItem(
                "completedCourses",
                JSON.stringify(completedCourses)
            );
        }

        document.getElementById(
            "congratsMessage"
        ).innerHTML = `
            <div class="congratulations">
                🎉 Congratulations! <br>
                You completed
                ${courses[courseId].title}
            </div>
        `;

    } else {

        completedCourses =
            completedCourses.filter(
                id => id !== courseId
            );

        localStorage.setItem(
            "completedCourses",
            JSON.stringify(completedCourses)
        );

        document.getElementById(
            "congratsMessage"
        ).innerHTML = `
            <div style="
                text-align:center;
                margin-top:20px;
                color:orange;
                font-weight:bold;
            ">
                ⚠️ Course Not Completed
            </div>
        `;
    }

    loadCompletedCourses();
    updateOverallProgress();
}


//LOAD SAVED PROGRESS


function loadProgress(courseId) {

    const saved =
        JSON.parse(
            localStorage.getItem(courseId)
        ) || [];

    const checks =
        document.querySelectorAll(".roadmap-check");

    checks.forEach((check, index) => {

        if (saved[index])
            check.checked = true;
    });

    updateCourseProgress(courseId);
}

// COMPLETED COURSES


function saveCompletedCourse(courseId) {
    

    let completedCourses =
        JSON.parse(
            localStorage.getItem("completedCourses")
        ) || [];

    if (!completedCourses.includes(courseId)) {

        completedCourses.push(courseId);

        localStorage.setItem(
            "completedCourses",
            JSON.stringify(completedCourses)
        );
    }

    loadCompletedCourses();
}

function loadCompletedCourses() {

    const completedList =
        document.getElementById("completedCourses");

    completedList.innerHTML = "";

    const completedCourses =
        JSON.parse(
            localStorage.getItem("completedCourses")
        ) || [];

    if(completedCourses.length === 0){

        completedList.innerHTML =
        "<li>No Completed Courses Yet</li>";

        return;
    }

    completedCourses.forEach(courseId => {

        const li =
        document.createElement("li");

        li.innerHTML =
        `🏆 ${courses[courseId].title}`;

        completedList.appendChild(li);

    });
}

//OVERALL PROGRESS

function updateOverallProgress() {

    const completed =
        JSON.parse(
            localStorage.getItem("completedCourses")
        ) || [];

    const totalCourses =
        Object.keys(courses).length;

    const percent =
        Math.round(
            (completed.length /
             totalCourses) * 100
        );

    document
        .getElementById(
            "overallProgressBar"
        )
        .style.width =
        percent + "%";

    document
        .getElementById(
            "overallProgressText"
        )
        .innerText =
        percent +
        "% Overall Completion";
}

// PAGE LOAD

window.onload = () => {

    loadCompletedCourses();

    updateOverallProgress();
};