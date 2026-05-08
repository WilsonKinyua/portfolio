"use client"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const projects = [
    {
        title: 'Axmed',
        type: 'Healthtech Website',
        description: 'A healthtech website focused on accelerating access to medicines across underserved markets.',
        image: '/img/projects/23.webp',
        link: 'https://www.axmed.com/',
        featured: true,
    },
    {
        title: 'Newbridge Connect Limited',
        type: 'Website / CMS',
        description: 'Language services website for Pan-African organizations and entities involved in investments and operations throughout Africa.',
        image: '/img/projects/12.png',
        link: 'https://newbridgeconnect.com/',
        featured: true,
    },
    {
        title: 'Humphrey Kariuki',
        type: 'Portfolio',
        description: 'A portfolio platform centered on entrepreneurship, environmental stewardship, ecosystem restoration, and community well-being.',
        image: '/img/projects/11.png',
        link: 'https://humphreykariuki.com/',
        featured: true,
    },
    {
        title: 'Inkomoko',
        type: 'Website / CMS',
        description: 'A website for an organization backing entrepreneurs as a pathway to dignity and economic transformation.',
        image: '/img/projects/10.png',
        link: 'https://www.inkomoko.com',
        featured: true,
    },
    {
        title: 'Dalbit Petroleum Ltd',
        type: 'Website / CMS',
        description: 'Corporate website for a Janus Continental Group member operating across Eastern, Central, and Southern Africa.',
        image: '/img/projects/9.png',
        link: 'https://www.dalbitpetroleum.com/en',
        featured: true,
    },
    {
        title: 'Connect Britam',
        type: 'Insurance Platform',
        description: 'A Britam platform for discovering and accessing affordable insurance products for families and businesses.',
        image: '/img/projects/15.png',
        link: 'https://connect.britam.com/',
        featured: true,
    },
    {
        title: 'Salaam Somali Bank (SSB)',
        type: 'Website',
        description: 'A banking website for Somalia\'s first privately owned bank, serving individuals, SMEs, and corporate clients.',
        image: '/img/projects/7.png',
        link: 'https://salaam-somali.wdev.co.ke',
    },
    {
        title: 'Mount Kenya Wildlife Conservancy (MKWC)',
        type: 'Website / CMS',
        description: 'A conservation website for a trust preserving wildlife, habitats, and environmental education programs.',
        image: '/img/projects/1.png',
        link: 'https://mountkenyawildlifeconservancy.org',
    },
    {
        title: 'Afriply',
        type: 'Marketplace / Admin Portal',
        description: 'A timber intelligence platform supporting marketplace, inventory, pricing, and operational workflows.',
        image: '/img/projects/14.png',
        link: 'https://afriply.wdev.co.ke',
    },
    {
        title: 'QNET Say NO! campaign',
        type: 'Website',
        description: 'A campaign website mobilising stakeholder action against job scams, trafficking, and illegal migration.',
        image: '/img/projects/2.png',
        link: 'https://saynocampaign.org/',
    },
    {
        title: 'Third African Congress on Conservation Agriculture (3ACCA)',
        type: 'Web App / CMS',
        description: 'Congress website for conservation agriculture and sustainable mechanisation in Africa.',
        image: '/img/projects/3.png',
        link: 'https://africacacongress.org/',
    },
    {
        title: 'Wilson Kinyua Portfolio',
        type: 'UI/UX Design (Figma)',
        description: 'A portfolio concept created to showcase work, process, and design direction.',
        image: '/img/projects/6.png',
        link: 'https://www.figma.com/proto/qZamuTJoDF7IT96EL1iBcA?node-id=0-1&t=o97YJSuOXGST2RQG-6',
    },
    {
        title: 'Paya Finance',
        type: 'Mobile Application',
        description: 'A fintech mobile app for account opening, transfers, bill payments, purchases, and money movement.',
        image: '/img/projects/4.png',
        link: 'https://play.google.com/store/apps/details?id=com.paya.paya&pcampaignid=web_share',
    },
    {
        title: 'The Newmark Group Limited',
        type: 'Website / CMS',
        description: 'Corporate website for a growing African integrated marketing communications firm.',
        image: '/img/projects/5.png',
        link: 'https://newmark-imc.com/',
    },
    {
        title: 'Procurement Newmark',
        type: 'Procurement Platform',
        description: 'A procurement platform for approvals, vendors, finance workflows, and operational purchasing control.',
        image: '/img/projects/17.png',
        link: 'https://procurement.newmark-imc.com/',
    },
    {
        title: 'Pixelpoint',
        type: 'Website / Platform',
        description: 'A digital website project focused on product, brand, and execution for PixelPoint.',
        image: '/img/projects/18.png',
        link: 'https://www.pixelpoint.co.ke/',
    },
    {
        title: 'Decisioning Africa',
        type: 'Decisioning Platform',
        description: 'A platform for data-driven decisioning, workflow automation, and operational intelligence.',
        image: '/img/projects/16.png',
        link: 'https://decisioning.africa/',
    },
    {
        title: 'ArcSkills',
        type: 'Website',
        description: 'A vocational training website focused on accessible, practical, industry-relevant education.',
        image: '/img/projects/8.png',
        link: 'https://arcskills.co.ke/',
    },
]

export default function Projects() {
    const featuredProjects = projects.filter((project) => project.featured)
    const additionalProjects = projects.filter((project) => !project.featured)

    return (
        <div className="space-y-8">
            <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
                {featuredProjects.map((project) => (
                    <Card key={project.title} className="bg-transparent border-2 border-primary-foreground overflow-hidden h-full">
                        <CardHeader className="p-0">
                            <CardDescription className="aspect-[16/10] bg-primary-foreground/40">
                                <Image
                                    src={project.image}
                                    alt={`${project.title} project screenshot`}
                                    width={640}
                                    height={400}
                                    className="w-full h-full object-contain p-4"
                                    unoptimized
                                />
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-5">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs text-primary uppercase font-semibold tracking-wide">
                                        {project.type}
                                    </p>
                                    <CardTitle className="text-xl my-3 leading-tight hover:text-primary transition duration-500">
                                        <a href={project.link} target={project.link.startsWith('#') ? undefined : "_blank"} rel="noopener noreferrer">
                                            {project.title}
                                        </a>
                                    </CardTitle>
                                </div>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <a
                                                href={project.link}
                                                target={project.link.startsWith('#') ? undefined : "_blank"}
                                                rel="noopener noreferrer"
                                                aria-label={`View ${project.title}`}
                                            >
                                                <ArrowUpRight
                                                    className="text-primary h-10 w-10 border-2 border-primary rounded-full p-2 hover:bg-primary hover:text-white transition duration-500"
                                                />
                                            </a>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            View Project
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                            <p className="text-sm leading-7 text-muted-foreground line-clamp-3">
                                {project.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <details className="max-w-5xl mx-auto">
                <summary className="cursor-pointer text-center text-primary hover:underline">
                    View {additionalProjects.length} more projects
                </summary>
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-6">
                    {additionalProjects.map((project) => (
                        <a
                            key={project.title}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group grid grid-cols-[7rem_1fr_auto] items-start gap-4 rounded-lg border border-primary-foreground p-3 transition duration-500 hover:border-primary"
                        >
                            <div className="aspect-[4/3] overflow-hidden rounded-md bg-primary-foreground/40">
                                <Image
                                    src={project.image}
                                    alt={`${project.title} project screenshot`}
                                    width={160}
                                    height={120}
                                    className="h-full w-full object-cover"
                                    unoptimized
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs text-primary uppercase font-semibold tracking-wide truncate">
                                    {project.type}
                                </p>
                                <h4 className="font-semibold my-1 group-hover:text-primary transition duration-500">
                                    {project.title}
                                </h4>
                                <p className="text-sm leading-6 text-muted-foreground line-clamp-2">
                                    {project.description}
                                </p>
                            </div>
                            <ArrowUpRight className="text-primary h-5 w-5 flex-shrink-0 mt-1" />
                        </a>
                    ))}
                </div>
            </details>
        </div>
    )
}
