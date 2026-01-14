// Admin Panel JavaScript - Tool Management System with Firebase

// Default tools data (same as in index.html)
const defaultToolsData = [
    { id: 2, heading: "Remove pictures from socail media", website: "https://stopncii.org", description: "Securely remove non-consensual intimate images from social media platforms." },
    { id: 3, heading: "Remove result about you", website: "https://www.google.com/search?q=google+removal+request", description: "Request removal of your personal information from Google search results." },
    { id: 4, heading: "Udemy courses", website: "https://www.4funbox.com/wap/share/filelist?surl=OYcXIbDMIt7lIVWFOdgcJA&path=%2F400TB-Udemy&isSelected=true", description: "Access a collection of educational resources and Udemy courses." },
    { id: 5, heading: "Excel all triks", website: "https://www.youtube.com/watch?v=FawxeTR2ewY", description: "Master Microsoft Excel with this comprehensive video tutorial on tips and tricks." },
    { id: 6, heading: "Hacker ChatGPT", website: "https://www.whiterabbitneo.com/sign-in?callbackUrl=https%3A%2F%2Fwww.whiterabbitneo.com%2Fsign-in", description: "Access WhiteRabbitNeo, an AI model specialized for cybersecurity and coding." },
    { id: 7, heading: "Make free website with hosting", website: "https://www.odoo.com", description: "Build and host your own website for free using Odoo's website builder." },
    { id: 8, heading: "Video to cartoon", website: "https://lensgo.ai/style-transfer", description: "Transform your videos into cartoon style using AI style transfer." },
    { id: 9, heading: "Cheap hosting", website: "https://hostingial.com/hosting/#planss", description: "Affordable web hosting plans for your websites and projects." },
    { id: 10, heading: "Paid apps", website: "https://filecr.com/", description: "Download a wide variety of software and applications." },
    { id: 11, heading: "Module for Ls patch", website: "https://modules.lsposed.org/", description: "Repository for LSPosed modules to customize Android." },
    { id: 12, heading: "YouTube", website: "https://www.youtube.com/watch?v=DM8DbOa-264", description: "Watch educational and entertainment videos on YouTube." },
    { id: 13, heading: "Search internet history", website: "https://whatsmyname.app", description: "Trace usernames across many websites to find digital footprints." },
    { id: 14, heading: "Online phone numbers", website: "https://onlinesim.io/#try", description: "Receive SMS online with temporary virtual phone numbers." },
    { id: 15, heading: "Fix all electronics", website: "https://www.ifixit.com", description: "Repair guides and tear-downs for all kinds of electronics." },
    { id: 16, heading: "Dropshipping in sudia", website: "https://ksadrop.com", description: "Dropshipping services and resources tailored for Saudi Arabia." },
    { id: 17, heading: "Online tickets buy", website: "https://wego.pk", description: "Book flights and hotels specifically for travelers in Pakistan." },
    { id: 18, heading: "For hosting php website", website: "https://dash.infinityfree.com/accounts#google_vignette", description: "Free PHP web hosting with MySQL support from InfinityFree." },
    { id: 19, heading: "Beautyandhealth", website: "https://beautyandhealth.great-site.net", description: "Resources and tips for beauty and health maintenance." },
    { id: 20, heading: "Github repositories", website: "https://github.com/YouBTech01?tab=repositories", description: "Browse a collection of open-source projects and code repositories." },
    { id: 21, heading: "Excel AI Chat", website: "https://www.quadratichq.com", description: "Chat with your data using AI-powered spreadsheets." },
    { id: 22, heading: "Awami okara", website: "https://pser.punjab.gov.pk/register", description: "Registration portal for Punjab social protection services." },
    { id: 23, heading: "Ollama modelfile", website: "https://github.com/ollama/ollama/blob/main/docs/modelfile.md", description: "Documentation on how to create and customize Ollama models." },
    { id: 24, heading: "Ollama import", website: "https://github.com/ollama/ollama/blob/main/docs/import.md", description: "Guide for importing custom models into Ollama." },
    { id: 25, heading: "Mushtarqa khata ki taqseem", website: "https://askfortaqseem.pulse.gop.pk", description: "Punjab government portal for land division and distribution." },
    { id: 26, heading: "Open-WebUI", website: "http://localhost:8080", description: "Local interface for managing and chatting with LLMs." },
    { id: 27, heading: "Blockmesh", website: "https://app.blockmesh.xyz/", description: "Decentralized network connectivity tool." },
    { id: 28, heading: "Gradient-network", website: "https://app.gradient.network/dashboard", description: "Dashboard for managing Gradient network resources." },
    { id: 29, heading: "X.com", website: "https://x.com/home", description: "The social media platform formerly known as Twitter." },
    { id: 30, heading: "Teneo rewards", website: "https://dashboard.teneo.pro/rewards", description: "Track and claim rewards on the Teneo platform." },
    { id: 31, heading: "Get govt certificate fee return", website: "https://certifications.pitb.gov.pk", description: "PITB portal for certification fee reimbursements." },
    { id: 32, heading: "Courses registration", website: "https://learn.psdf.org.pk/Courses/TraineeRegistration?ProgramID=NR5ASfwOSZ6eQEn8Dmmeqw", description: "Register for vocational training courses under PSDF." },
    { id: 33, heading: "Get API key", website: "https://openrouter.ai", description: "Get unified API keys for various LLMs via OpenRouter." },
    { id: 34, heading: "Browser-use github", website: "https://github.com/browser-use/browser-use", description: "Library for controlling browsers programmatically with AI." },
    { id: 35, heading: "Web-ui github", website: "https://github.com/browser-use/web-ui", description: "Web interface repository for the Browser-use library." },
    { id: 36, heading: "Openrouter", website: "https://openrouter.ai", description: "Access multiple AI models through a single API." },
    { id: 37, heading: "n8n", website: "https://n8n.io", description: "Workflow automation tool to connect your apps and data." },
    { id: 38, heading: "All in one ai tools", website: "https://www.aixploria.com/en/", description: "Directory of the latest AI tools and services." },
    { id: 39, heading: "Create video", website: "https://omnihuman-lab.github.io", description: "Generate realistic human videos from text or audio." },
    { id: 40, heading: "Google audio", website: "https://notebooklm.google.com/", description: "AI research assistant that can synthesize audio from notes." },
    { id: 41, heading: "Image generator", website: "https://notebooklm.google.com/", description: "Generate insights and potentially visuals from your documents." },
    { id: 42, heading: "Text to video", website: "https://huggingface.co/spaces/ByteDance/AnimateDiff-Lightning", description: "Generate videos from text using AnimateDiff Lightning." },
    { id: 43, heading: "Image- Leonardo", website: "https://leonardo.ai/", description: "Create production-quality visual assets with AI." },
    { id: 44, heading: "Video- Hailuoai", website: "https://hailuoai.video/", description: "AI-powered video generation platform." },
    { id: 45, heading: "Voice over- Poppop", website: "https://poppop.ai/", description: "Generate realistic voiceovers for your content." },
    { id: 46, heading: "Face Swap- Remaker", website: "https://remaker.ai/", description: "Swap faces in photos and videos easily with AI." },
    { id: 47, heading: "Face Swap-Vidqu", website: "https://www.vidqu.ai/", description: "High-quality video face swapping tool." },
    { id: 48, heading: "Voice over", website: "https://ttsopenai.com", description: "Convert text to speech using advanced AI voices." },
    { id: 49, heading: "Temp email", website: "https://smailpro.com/temporary-email", description: "Get a temporary email address to avoid spam." },
    { id: 50, heading: "Image to video", website: "https://www.klingai.com", description: "Animate static images into video clips." },
    { id: 51, heading: "Kaiber", website: "https://kaiber.ai", description: "AI creative lab for animating videos and music visuals." },
    { id: 52, heading: "Pixverse", website: "https://app.pixverse.ai/", description: "Create stunning videos from text prompts." },
    { id: 53, heading: "Hailuoai", website: "https://hailuoai.video", description: "Advanced video generation capabilities." },
    { id: 54, heading: "Visla", website: "https://www.visla.us/ai-video-generator", description: "All-in-one video storytelling platform." },
    { id: 55, heading: "Voice over", website: "https://ttsfree.com", description: "Free text-to-speech converter with multiple languages." },
    { id: 56, heading: "Creat animated images", website: "https://www.meta.ai", description: "Create and animate images using Meta's AI tools." },
    { id: 57, heading: "Html cheat sheet", website: "https://htmlcheatsheet.com/", description: "Interactive HTML cheat sheet with preview." },
    { id: 58, heading: "Htmlcheatsheet", website: "https://webaim.org/resources/htmlcheatsheet/", description: "Accessibility-focused HTML reference guide." },
    { id: 59, heading: "Hassan github", website: "https://github.com/hassan0786786?tab=repositories", description: "Personal GitHub portfolio and projects." },
    { id: 60, heading: "Hassan first project", website: "https://hassan0786786.github.io/My_first_project/", description: "A showcase of a beginner web project." },
    { id: 61, heading: "Hassan second project", website: "https://hassan0786786.github.io/My_Second_project/", description: "A showcase of a secondary web project." },
    { id: 62, heading: "Latest font", website: "https://www.dafont.com/new.php?page=5", description: "Download the newest free fonts for your designs." },
    { id: 63, heading: "Online tutors or online teacher job", website: "https://parhailikhai.com", description: "Platform connecting students with online tutors." },
    { id: 64, heading: "Chegg", website: "https://www.chegg.com", description: "Textbook rentals and homework help services." },
    { id: 65, heading: "Beacontutorspk", website: "https://beacontutorspk.com", description: "Tutoring services provider in Pakistan." },
    { id: 66, heading: "Preply", website: "https://preply.com", description: "Learn languages with online tutors." },
    { id: 67, heading: "Coursea project", website: "https://github.com/cvanlent?tab=repositories", description: "Repository containing Coursera project assignments." },
    { id: 68, heading: "Nadra complaints", website: "https://complaints.nadra.gov.pk", description: "File complaints with the National Database & Registration Authority." },
    { id: 69, heading: "Create video", website: "https://www.hedra.com/app/video", description: "AI tool for creating talking avatars and videos." },
    { id: 70, heading: "Google studio", website: "https://aistudio.google.com/prompts/new_chat", description: "Experiment with Google's latest AI models." },
    { id: 71, heading: "HEC application", website: "https://eservices.hec.gov.pk/#/track-application", description: "Track your Higher Education Commission applications." },
    { id: 72, heading: "For audio voice over", website: "https://vercel.com/docs/ai/elevenlabs", description: "Integrate ElevenLabs voice AI into Vercel projects." },
    { id: 73, heading: "Make cv online", website: "https://app.qwikresume.com/resume-examples", description: "Create professional resumes quickly online." },
    { id: 74, heading: "Chat with excel or csv file", website: "https://www.chatcsv.co/?ref=futuretools.io", description: "Analyze your CSV data by chatting with it." },
    { id: 75, heading: "Made-in-china", website: "https://www.made-in-china.com", description: "Source products directly from Chinese manufacturers." },
    { id: 76, heading: "Ctoy", website: "https://www.ctoy.com.cn", description: "Marketplace for Chinese toys and games." },
    { id: 77, heading: "Dhgate", website: "https://www.dhgate.com", description: "Wholesale marketplace for global trade." },
    { id: 78, heading: "1688", website: "https://www.1688.com", description: "Leading B2B domestic trade marketplace in China." },
    { id: 79, heading: "All templates video and audio", website: "https://www.psdly.to/elements", description: "Download premium design, video, and audio templates." },
    { id: 80, heading: "Make video without face", website: "https://faceless.video", description: "Create faceless videos specifically for social media." },
    { id: 81, heading: "New all ai in one", website: "https://deepai.org", description: "Suite of AI tools for art, text, and code generation." },
    { id: 82, heading: "Image to video", website: "https://app.klingai.com/global/text-to-audio/new", description: "Convert static images into dynamic videos." },
    { id: 83, heading: "2d map to 3d map", website: "https://forum.mobilism.org/viewtopic.php?f=432&t=5860246&hilit=planner+5d", description: "Resources for converting 2D floor plans to 3D." },
    { id: 84, heading: "Create ai voice", website: "https://app.speaktor.com/dashboard", description: "Convert text into natural-sounding speech." },
    { id: 86, heading: "Azag punjab", website: "https://azag.punjab.gov.pk/applications", description: "Punjab government application portal." },
    { id: 87, heading: "Panel for socail media", website: "https://smmwolfix.com", description: "SMM panel for boosting social media engagement." },
    { id: 88, heading: "Voice generate", website: "https://www.openai.fm", description: "Generate AI voices and audio content." },
    { id: 89, heading: "Online radio fm", website: "https://radio.garden/visit/mirpur/cViWCOYu", description: "Explore live radio stations from around the globe." },
    { id: 90, heading: "Mefil e millad cdr files", website: "https://graficsea.com/mehfil-e-naat-and-milad-pbuh-flex-poster-cdr-file/", description: "Download vector graphics for religious events." },
    { id: 91, heading: "Image create with any prompt", website: "https://playground.bfl.ai/image/generate/49f4ae4e-91ca-4b21-b4fc-b89b7fe48f44", description: "Generate images from text prompts using advanced models." },
    { id: 92, heading: "Find socail media accounts", website: "https://facecheck.id", description: "Search the web for profiles using a photo." },
    { id: 93, heading: "Free courses", website: "https://www.mindluster.com", description: "Free online courses with certificates." },
    { id: 94, heading: "Youtube downloder", website: "https://cobalt.tools", description: "Clean, ad-free media downloader for web services." },
    { id: 95, heading: "Remove data from social media", website: "https://stopncii.org", description: "Tool to prevent the spread of intimate images." },
    { id: 96, heading: "Animate images", website: "https://labs.google/fx/tools/whisk", description: "Google Lab tool to add motion to images." },
    { id: 97, heading: "Repair any thing", website: "https://www.ifixit.com", description: "The free repair guide for everything." },
    { id: 98, heading: "Google courses", website: "https://skillshop.exceedlms.com/student/collection/648823-basics-code?sid_i=0", description: "Official Google training and certifications." },
    { id: 99, heading: "Live cameras on earth", website: "https://www.earthcam.com/newyears/ts/?cam=tsrobo3_ny2023", description: "View live webcams from famous locations worldwide." },
    { id: 100, heading: "Create a video", website: "https://app.pixverse.ai/home", description: "AI platform for generative video creation." },
    { id: 101, heading: "Translate docs", website: "https://www.deepl.com/en/translator/files", description: "Translate full document files accurately." },
    { id: 102, heading: "Business plan", website: "https://prometai.app", description: "AI assistant for generating business plans." },
    { id: 103, heading: "Code projects", website: "https://www.yahubaba.com/codeprojects", description: "Download web development projects and source code." },
    { id: 104, heading: "Compress high pdf", website: "https://avepdf.com/hyper-compress-pdf", description: "Hyper-compress PDF files without losing quality." },
    { id: 105, heading: "Image generate", website: "https://www.gentube.app", description: "Generate custom images for your projects." },
    { id: 106, heading: "Create video", website: "https://magiclight.ai", description: "Create videos with AI lighting effects." },
    { id: 107, heading: "Online numbers", website: "https://onlinesim.one/free_numbers/france/33748575680", description: "Free virtual numbers for SMS verification." },
    { id: 108, heading: "Find login and password", website: "https://bugmenot.com", description: "Share and find logins to bypass compulsory registration." },
    { id: 109, heading: "Spam email", website: "https://yopmail.com/en/wm", description: "Disposable email addresses to protect your inbox." },
    { id: 110, heading: "Online tv all world", website: "https://tv.garden/in/Gc9XUegVi0I6SC", description: "Watch TV channels from around the world." },
    { id: 111, heading: "Logout all websites at once", website: "http://SUPERLOGOUT.com", description: "Visits logout URLs of major services to log you out." },
    { id: 112, heading: "Edit image text", website: "https://photext.shop", description: "Edit text within images seamlessly." },
    { id: 113, heading: "Create website", website: "https://same.new", description: "Instantly start a new website project." },
    { id: 114, heading: "Paid gpt", website: "https://lmarena.ai/", description: "Compare and test various LLMs side-by-side." },
    { id: 115, heading: "Create google videos unlimted", website: "https://www.cloudskillsboost.google", description: "Google Cloud learning resources and labs." },
    { id: 116, heading: "Image in real animate", website: "https://labs.google/fx/tools/whisk", description: "Bring static images to life with AI motion." },
    { id: 117, heading: "Create website faster", website: "https://huggingface.co/spaces/enzostvs/deepsite", description: "AI tool to generate website layouts quickly." },
    { id: 118, heading: "Edit image functionally", website: "https://remaker.ai/home/", description: "Functional AI image editing suite." },
    { id: 119, heading: "Swap image", website: "https://remaker.ai/face-swap-free/", description: "Free tool to swap faces in images." },
    { id: 120, heading: "Know location anyone", website: "https://iplogger.org", description: "Track IP addresses and locations via links." },
    { id: 121, heading: "Prompt generator", website: "https://generateprompt.ai/en/", description: "Generate effective prompts for AI models." },
    { id: 122, heading: "Make ads", website: "https://app.predis.ai", description: "Generate social media ads and posts with AI." },
    { id: 123, heading: "Buy subscription", website: "http://PakViralhub.com", description: "Marketplace for digital subscriptions." },
    { id: 124, heading: "Free text to audio", website: "https://speechma.com", description: "Convert text to MP3 audio for free." },
    { id: 125, heading: "Free text to video", website: "https://app.klingai.com/global/", description: "Generate videos from text descriptions." },
    { id: 126, heading: "Free music & sound maker", website: "https://labs.google/fx/tools/music-fx-dj", description: "Create music and DJ mixes using Google's AI." },
    { id: 127, heading: "All photos editing", website: "https://remove.photos", description: "Tools to remove objects or backgrounds from photos." },
    { id: 128, heading: "Make a full website", website: "https://base44.com", description: "Website building platform for professionals." },
    { id: 129, heading: "Site map generator", website: "https://www.xml-sitemaps.com", description: "Generate XML sitemaps for SEO." },
    { id: 130, heading: "New chat gpt", website: "https://manus.im/app", description: "A new interface for chatting with AI models." },
    { id: 131, heading: "Unlimited all chatgpt models", website: "https://beta.lmarena.ai/", description: "Access various chat models for testing." },
    { id: 132, heading: "New movies", website: "http://www.hindimovies.to", description: "Streaming platform for movies." },
    { id: 133, heading: "Download everything", website: "https://ewasion.github.io/opendirectory-finder/#", description: "Search open directories for files." },
    { id: 135, heading: "Edit image according to yours", website: "https://ideogram.ai", description: "Generate images with typography and complex layouts." },
    { id: 136, heading: "New ai web", website: "https://chat.z.ai", description: "Conversational AI platform." },
    { id: 137, heading: "Online registery copy", website: "https://rod.pulse.gop.pk", description: "Access land registry records online." },
    { id: 138, heading: "All android app component", website: "https://m3.material.io", description: "Material Design 3 components and guidelines." },
    { id: 139, heading: "Image upscale", website: "https://ai.nero.com", description: "Upscale and enhance images using AI." },
    { id: 140, heading: "Google coder and github fixer", website: "https://jules.google", description: "Google's coding assistant tool." },
    { id: 141, heading: "Human content writer", website: "https://humbot.ai/humanize-ai", description: "Humanize AI-generated text to bypass detectors." },
    { id: 142, heading: "Tools website", website: "https://smallseotools.ai/", description: "Collection of SEO and AI writing tools." },
    { id: 143, heading: "Free ChatGPT", website: "https://chatgptfree.ai/chat", description: "Access ChatGPT functionality for free." },
    { id: 144, heading: "Add generate for business", website: "https://www.adgenai.com", description: "Generate ad copy and creatives for business." },
    { id: 145, heading: "Make video from images", website: "https://docs.google.com/videos/u/0/?pli=1", description: "Google Video creation tools." },
    { id: 146, heading: "Send whatsapp bulk messages", website: "https://www.app.aisensy.com/login", description: "Platform for WhatsApp marketing and support." },
    { id: 147, heading: "Vector any image", website: "https://www.recraft.ai", description: "Generate and edit vector art with AI." },
    { id: 148, heading: "Change packing image of brands", website: "https://www.packify.ai", description: "Design custom packaging for your brand." },
    { id: 149, heading: "Create android app", website: "https://a0.dev", description: "Develop mobile apps using AI assistance." },
    { id: 150, heading: "Fbr login", website: "https://iris.fbr.gov.pk/login", description: "Login to the Federal Board of Revenue portal." },
    { id: 151, heading: "Free text to voice", website: "https://ttsmaker.com", description: "Free online text-to-speech converter." },
    { id: 152, heading: "Free image to video", website: "https://www.klingai.com/global", description: "Transform images into video content." },
    { id: 153, heading: "Convert image to 3D", website: "https://www.meshy.ai", description: "Create 3D models from 2D images." },
    { id: 154, heading: "Free text to audio", website: "https://www.openai.fm", description: "Convert text into audio files." },
    { id: 155, heading: "Text to audio", website: "https://speechgen.io/en/tts-hindi-india", description: "Text-to-speech specifically for Hindi/India." },
    { id: 156, heading: "Text to audio 5000 words", website: "https://voicertool.com", description: "Long-form text-to-speech conversion." },
    { id: 157, heading: "Voice cloning", website: "https://fish.audio/app/voice-cloning", description: "Clone voices for realistic audio generation." },
    { id: 158, heading: "Punjab zameen", website: "https://www.punjab-zameen.gov.pk", description: "Land records system for Punjab." },
    { id: 159, heading: "Online registry copy", website: "https://rod.pulse.gop.pk", description: "Digital access to property registry documents." },
    { id: 160, heading: "Cdr converter to old version", website: "http://conversorcdr.com.br", description: "Convert CorelDRAW files to older versions." },
    { id: 161, heading: "Cdr converter to old version", website: "https://asanconvert.com/#converter", description: "Online file converter for various formats." },
    { id: 162, heading: "Complete website with preview free", website: "https://huggingface.co/spaces/enzostvs/deepsite", description: "Generate full website previews with AI." },
    { id: 163, heading: "Create video from image", website: "https://www.pippit.ai/", description: "Make videos from your static images." },
    { id: 164, heading: "Image editing", website: "https://dreamina.capcut.com/ai-tool/home?", description: "CapCut's AI tool for image editing." },
    { id: 165, heading: "Image models", website: "https://openart.ai/image/create/openart_photorealistic", description: "Create photorealistic images with OpenArt." },
    { id: 166, heading: "Bootstap library", website: "https://mdbootstrap.com/docs/standard/navigation/headers", description: "Bootstrap documentation for navigation headers." },
    { id: 167, heading: "Chat.z.ai", website: "https://chat.z.ai/", description: "Interact with the Z.ai chat assistant." },
    { id: 168, heading: "Chatglm", website: "https://chatglm.cn/main/alltoolsdetail?lang=en", description: "ChatGLM AI model interface." },
    { id: 169, heading: "Ernie.baidu", website: "https://ernie.baidu.com", description: "Baidu's ERNIE Bot AI platform." },
    { id: 170, heading: "New image edit", website: "https://www.lovart.ai", description: "AI art generation and editing tool." },
    { id: 171, heading: "Create story shorts", website: "https://www.roboneo.com/home", description: "Create short video stories automatically." },
    { id: 172, heading: "Jobs govt to oversease", website: "https://pmyp.gov.pk", description: "Prime Minister's Youth Programme portal." },
    { id: 173, heading: "Image mixboard create 10 images", website: "https://labs.google.com/mixboard/welcome", description: "Remix and create images with Google Mixboard." },
    { id: 174, heading: "Create songs ai", website: "https://singify.fineshare.com", description: "Create AI covers and songs." },
    { id: 175, heading: "Clone any website", website: "https://softlite.io/clonewebx", description: "Tool to clone website designs for study." },
    { id: 176, heading: "New text to video", website: "https://kie.ai/playground/veo3", description: "Playground for text-to-video generation." },
    { id: 177, heading: "Google sheets", website: "https://docs.google.com/spreadsheets/d/1SucsRT0uyc1GxvMh6Ff1MjD2SwMcYm4X/edit?usp=sharing", description: "Access shared Google Spreadsheet resources." },
    { id: 178, heading: "Find keyword and analysis tool", website: "https://toolerbox.com", description: "SEO tools for keyword finding and analysis." },
    { id: 179, heading: "HP drivers", website: "https://hpia.hpcloud.hp.com/downloads/driverpackcatalog/HP_Driverpack_Matrix_x64.html", description: "Catalog of HP drivers and software." },
    { id: 180, heading: "Face swap on video", website: "https://colab.research.google.com/drive/1L4PHcU_1h9R28EwvxHQctKWO26mUd2Xt?usp=sharing#scrollTo=lDYdfL3L71i1", description: "Google Colab notebook for video face swapping." },
    { id: 181, heading: "Online store whatsapp", website: "https://store.link", description: "Create an online store linked to WhatsApp." },
    { id: 182, heading: "Online store", website: "https://www.odoo.com", description: "Launch an e-commerce store with Odoo." },
    { id: 183, heading: "For upscale image", website: "https://picwish.com", description: "Remove backgrounds and upscale images." },
    { id: 184, heading: "Text to speech", website: "https://filme.imyfone.com/ai-tools/text-to-speech/", description: "iMyFone tool for text-to-speech generation." },
    { id: 185, heading: "Text to video", website: "https://www.wan-ai.co/wan-2-5", description: "Advanced text-to-video AI model." },
    { id: 186, heading: "Upscale images", website: "https://designer.microsoft.com", description: "Microsoft Designer tools for image creation." },
    { id: 187, heading: "Realityripple", website: "https://realityripple.com/", description: "Software and tools by RealityRipple." },
    { id: 188, heading: "Filepuma", website: "https://www.filepuma.com/", description: "Free software download repository." },
    { id: 189, heading: "Lo4d", website: "https://www.lo4d.com/", description: "Download free and shareware software." },
    { id: 190, heading: "Oldergeeks", website: "https://www.oldergeeks.com/index.html", description: "No-nonsense software downloads." },
    { id: 191, heading: "Clothes sizes", website: "https://freesewing.eu", description: "Open source sewing patterns and sizing." },
    { id: 192, heading: "Tool websites", website: "https://www.mcstumble.com/tools", description: "Collection of Minecraft related tools." },
    { id: 193, heading: "Live animal cameras", website: "https://explore.org/livecams/currently-live", description: "Watch live nature and animal cameras." },
    { id: 194, heading: "Learn any course", website: "https://learn-anything.xyz", description: "Interactive roadmaps to learn any subject." },
    { id: 195, heading: "Learn hack knowledge", website: "https://www.hacksplaining.com/lessons", description: "Learn about security vulnerabilities interactively." },
    { id: 196, heading: "Human body information 3d", website: "https://human.biodigital.com", description: "Interactive 3D exploration of the human body." },
    { id: 197, heading: "Photo lighting", website: "https://photoskop.com", description: "Interactive photography lighting simulator." },
    { id: 198, heading: "Wifi find", website: "https://wifispc.com", description: "Map of Wi-Fi passwords and hotspots." },
    { id: 199, heading: "Play online games", website: "https://myemulator.onl", description: "Play retro console games in your browser." },
    { id: 200, heading: "Developers.google", website: "https://developers.google.com/speed", description: "Google tools for web performance." },
    { id: 201, heading: "Cloudflare", website: "https://1.1.1.1/dns/", description: "Fast and private DNS resolver by Cloudflare." },
    { id: 202, heading: "Make your work road map", website: "https://roadmap.sh/ai/course", description: "Developer roadmaps and learning paths." },
    { id: 203, heading: "Scale to universe all", website: "https://scaleofuniverse.com/en", description: "Explore the scale of the universe interactively." },
    { id: 204, heading: "Mcp server", website: "https://www.testsprite.com/dashboard/mcp/tests", description: "Dashboard for MCP testing services." },
    { id: 205, heading: "Free upload image", website: "https://postimages.org", description: "Free image hosting and sharing." },
    { id: 206, heading: "Image to video", website: "https://artlist.io", description: "Royalty-free music and SFX for videos." },
    { id: 207, heading: "Linux husnian dark web", website: "https://github.com/hasnain-dark-net?tab=repositories", description: "Security research repositories." },
    { id: 208, heading: "Read website without pay", website: "https://www.removepaywall.com", description: "Access articles behind paywalls." },
    { id: 209, heading: "New detail website creations", website: "https://agent.minimax.io", description: "MiniMax AI agent interface." },
    { id: 210, heading: "New ai chat", website: "https://www.kimi.com/en", description: "Kimi AI chat assistant." },
    { id: 211, heading: "Remove info from google", website: "https://www.google.com/search?q=mark+vincent+bandibas+remove", description: "Search query for removal of personal data." },
    { id: 212, heading: "Free courses and certificates", website: "https://www.classcentral.com", description: "Aggregator for online courses and MOOCs." },
    { id: 213, heading: "Quiz any topic", website: "https://www.sporcle.com/type", description: "Trivia and quizzes on various topics." },
    { id: 214, heading: "New image and video creater", website: "https://higgsfield.ai/popcorn", description: "Creative AI platform for visual content." },
    { id: 215, heading: "Make explainer video", website: "https://video.golpoai.com", description: "Create explainer videos with AI." },
    { id: 216, heading: "Video from images", website: "https://videoinu.com/app/home", description: "Transform images into video sequences." },
    { id: 217, heading: "Deep researcher on PHD", website: "https://consensus.app", description: "AI search engine for research papers." },
    { id: 218, heading: "All in one ai tools", website: "https://yupp.ai", description: "Hub for various AI tools and services." },
    { id: 219, heading: "Free video creater", website: "https://abacus.ai", description: "AI platform for enterprise solutions." },
    { id: 220, heading: "Online jobs", website: "https://weworkremotely.com/", description: "Remote work job board." },
    { id: 221, heading: "Video editor jobs", website: "https://ytjobs.co/talent/signup", description: "Find jobs for YouTube video editing." },
    { id: 222, heading: "Online jobs meeting", website: "https://www.finalroundai.com/interview-copilot", description: "AI copilot for job interviews." },
    { id: 223, heading: "Web elements react app", website: "https://reactbits.dev", description: "React components and animations library." },
    { id: 224, heading: "Best sound effects", website: "https://www.101soundboards.com/", description: "Collection of soundboards and sound effects." }
];

// Storage key
const STORAGE_KEY = 'aliDecentTools';

// State
let toolsData = [];
let filteredTools = [];
let currentPage = 1;
let itemsPerPage = 15;
let editingToolId = null;
let selectedTools = [];
let unsubscribeToolsListener = null; // For Firebase listener

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Wait for Firebase to be ready
    if (window.firebaseReady) {
        initializeApp();
    } else {
        window.addEventListener('firebaseReady', () => {
            initializeApp();
        });
    }
});

function initializeApp() {
    console.log('Initializing app with Firebase...');
    initializeData();
    renderStats();
    renderTable();
    setupEventListeners();
}

// Initialize data from Firebase or default
async function initializeData() {
    try {
        // Check if Firebase is available
        if (window.firebaseDB && window.firebaseCollection && window.firebaseOnSnapshot) {
            console.log('Setting up Firebase listener for tools...');
            // Set up real-time listener for tools data
            const toolsCollection = window.firebaseCollection(window.firebaseDB, 'tools');
            
            // Remove previous listener if exists
            if (unsubscribeToolsListener) {
                unsubscribeToolsListener();
            }
            
            // Set up new listener
            unsubscribeToolsListener = window.firebaseOnSnapshot(toolsCollection, (snapshot) => {
                console.log('Firebase snapshot received, documents:', snapshot.size);
                toolsData = [];
                snapshot.forEach((doc) => {
                    const tool = doc.data();
                    tool.id = parseInt(doc.id); // Convert document ID to number
                    toolsData.push(tool);
                });
                
                // If no tools exist, initialize with default data
                if (toolsData.length === 0) {
                    console.log('No tools in Firebase, using default data');
                    toolsData = [...defaultToolsData];
                    saveData(); // This will save to Firebase
                } else {
                    console.log('Loaded', toolsData.length, 'tools from Firebase');
                }
                
                filteredTools = [...toolsData];
                renderStats();
                renderTable();
            }, (error) => {
                console.error("Error listening to tools data: ", error);
                // Fallback to localStorage
                loadFromLocalStorage();
            });
        } else {
            console.log('Firebase not available, using localStorage');
            // Fallback to localStorage if Firebase not available
            loadFromLocalStorage();
        }
    } catch (error) {
        console.error("Error initializing data: ", error);
        // Fallback to localStorage
        loadFromLocalStorage();
    }
}

// Fallback method to load from localStorage
function loadFromLocalStorage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        toolsData = JSON.parse(stored);
    } else {
        toolsData = [...defaultToolsData];
        saveToLocalStorage();
    }
    filteredTools = [...toolsData];
}

// Save data to Firebase
async function saveData() {
    try {
        // Check if Firebase is available
        if (window.firebaseDB && window.firebaseCollection && window.firebaseDoc && window.firebaseSetDoc) {
            console.log('Saving', toolsData.length, 'tools to Firebase...');
            // Save each tool as a separate document
            const toolsCollection = window.firebaseCollection(window.firebaseDB, 'tools');
            
            // Save each tool
            for (const tool of toolsData) {
                const toolDoc = window.firebaseDoc(toolsCollection, tool.id.toString());
                await window.firebaseSetDoc(toolDoc, tool);
            }
            
            console.log('Successfully saved all tools to Firebase!');
            
            // Also save to localStorage as backup
            saveToLocalStorage();
        } else {
            console.log('Firebase not available, saving to localStorage only');
            // Fallback to localStorage if Firebase not available
            saveToLocalStorage();
        }
    } catch (error) {
        console.error("Error saving data to Firebase: ", error);
        // Fallback to localStorage
        saveToLocalStorage();
    }
}

// Fallback method to save to localStorage
function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toolsData));
}

// Get category from tool data
function getCategory(tool) {
    const text = (tool.heading + " " + (tool.description || "") + " " + tool.website).toLowerCase();
    
    if (text.includes('ai') || text.includes('gpt') || text.includes('chat') || text.includes('bot') || text.includes('voice') || text.includes('deep') || text.includes('neural') || text.includes('model') || text.includes('llm') || text.includes('gemini') || text.includes('claude')) return 'AI & Intelligence';
    if (text.includes('video') || text.includes('image') || text.includes('photo') || text.includes('music') || text.includes('sound') || text.includes('animate') || text.includes('face') || text.includes('cartoon') || text.includes('design') || text.includes('edit')) return 'Media & Design';
    if (text.includes('github') || text.includes('code') || text.includes('html') || text.includes('css') || text.includes('web') || text.includes('host') || text.includes('api') || text.includes('dev') || text.includes('app') || text.includes('react')) return 'Development & Tech';
    if (text.includes('course') || text.includes('study') || text.includes('learn') || text.includes('tutor') || text.includes('edu') || text.includes('udemy') || text.includes('certificate')) return 'Education & Learning';
    if (text.includes('social') || text.includes('youtube') || text.includes('insta') || text.includes('tiktok') || text.includes('whatsapp') || text.includes('facebook') || text.includes('twitter') || text.includes('x.com')) return 'Social Media';
    if (text.includes('shop') || text.includes('store') || text.includes('buy') || text.includes('business') || text.includes('money') || text.includes('dropship') || text.includes('job')) return 'Business & Shopping';
    return 'Utilities & General';
}

// Get category class
function getCategoryClass(category) {
    const classes = {
        'AI & Intelligence': 'ai',
        'Media & Design': 'media',
        'Development & Tech': 'dev',
        'Education & Learning': 'edu',
        'Social Media': 'social',
        'Business & Shopping': 'business',
        'Utilities & General': 'utility'
    };
    return classes[category] || 'utility';
}

// Render stats cards
function renderStats() {
    const categories = {};
    toolsData.forEach(tool => {
        const cat = getCategory(tool);
        categories[cat] = (categories[cat] || 0) + 1;
    });

    document.getElementById('totalTools').textContent = toolsData.length;
    document.getElementById('totalCategories').textContent = Object.keys(categories).length;
    document.getElementById('aiTools').textContent = categories['AI & Intelligence'] || 0;
    document.getElementById('mediaTools').textContent = categories['Media & Design'] || 0;
}

// Render table
function renderTable() {
    const tbody = document.getElementById('toolsTableBody');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageTools = filteredTools.slice(start, end);

    if (pageTools.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6">
                    <div class="empty-state">
                        <div class="icon">🔍</div>
                        <h3>No tools found</h3>
                        <p>Try adjusting your search or filter criteria</p>
                    </div>
                </td>
            </tr>
        `;
        document.getElementById('pagination').innerHTML = '';
        document.getElementById('paginationInfo').textContent = '';
        return;
    }

    tbody.innerHTML = pageTools.map(tool => {
        const category = getCategory(tool);
        const categoryClass = getCategoryClass(category);
        const isSelected = selectedTools.includes(tool.id);
        
        return `
            <tr data-id="${tool.id}">
                <td>
                    <div class="checkbox-wrapper">
                        <input type="checkbox" ${isSelected ? 'checked' : ''} onchange="toggleSelectTool(${tool.id})">
                    </div>
                </td>
                <td><span class="tool-id">#${tool.id}</span></td>
                <td class="tool-name">${escapeHtml(tool.heading)}</td>
                <td><a href="${tool.website}" target="_blank" class="tool-url">${getDomain(tool.website)}</a></td>
                <td class="tool-description" title="${escapeHtml(tool.description || '')}">${escapeHtml(tool.description || 'No description')}</td>
                <td><span class="category-badge ${categoryClass}">${category}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-secondary btn-sm btn-icon" onclick="openEditModal(${tool.id})" title="Edit">✏️</button>
                        <button class="btn btn-danger btn-sm btn-icon" onclick="openDeleteModal(${tool.id})" title="Delete">🗑️</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    renderPagination();
    updateBulkActions();
}

// Render pagination
function renderPagination() {
    const totalPages = Math.ceil(filteredTools.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    const info = document.getElementById('paginationInfo');
    
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, filteredTools.length);
    info.textContent = `Showing ${start}-${end} of ${filteredTools.length} tools`;

    let html = '';
    
    // Previous button
    html += `<button ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})">◀ Prev</button>`;
    
    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    
    if (endPage - startPage + 1 < maxVisible) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    if (startPage > 1) {
        html += `<button onclick="goToPage(1)">1</button>`;
        if (startPage > 2) html += `<button disabled>...</button>`;
    }
    
    for (let i = startPage; i <= endPage; i++) {
        html += `<button class="${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += `<button disabled>...</button>`;
        html += `<button onclick="goToPage(${totalPages})">${totalPages}</button>`;
    }
    
    // Next button
    html += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})">Next ▶</button>`;
    
    pagination.innerHTML = html;
}

// Go to page
function goToPage(page) {
    currentPage = page;
    renderTable();
    window.scrollTo({ top: document.getElementById('toolsTable').offsetTop - 100, behavior: 'smooth' });
}

// Setup event listeners
function setupEventListeners() {
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        filterTools();
    });
    
    // Category filter
    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        filterTools();
    });
    
    // Modal close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeAllModals();
            }
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

// Filter tools
function filterTools() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    filteredTools = toolsData.filter(tool => {
        const matchesSearch = !search || 
            tool.heading.toLowerCase().includes(search) || 
            tool.website.toLowerCase().includes(search) ||
            (tool.description && tool.description.toLowerCase().includes(search));
        
        const matchesCategory = !category || getCategory(tool) === category;
        
        return matchesSearch && matchesCategory;
    });
    
    currentPage = 1;
    renderTable();
}

// Open add modal
function openAddModal() {
    editingToolId = null;
    document.getElementById('modalTitle').innerHTML = '➕ Add New Tool';
    document.getElementById('toolForm').reset();
    document.getElementById('toolModal').classList.add('active');
}

// Open edit modal
function openEditModal(id) {
    const tool = toolsData.find(t => t.id === id);
    if (!tool) return;
    
    editingToolId = id;
    document.getElementById('modalTitle').innerHTML = '✏️ Edit Tool';
    document.getElementById('toolHeading').value = tool.heading;
    document.getElementById('toolWebsite').value = tool.website;
    document.getElementById('toolDescription').value = tool.description || '';
    document.getElementById('toolModal').classList.add('active');
}

// Close tool modal
function closeToolModal() {
    document.getElementById('toolModal').classList.remove('active');
    editingToolId = null;
}

// Save tool (add or edit) - Updated to work with Firebase
function saveTool() {
    const heading = document.getElementById('toolHeading').value.trim();
    const website = document.getElementById('toolWebsite').value.trim();
    const description = document.getElementById('toolDescription').value.trim();
    
    if (!heading || !website) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate URL
    try {
        new URL(website);
    } catch {
        showToast('Please enter a valid URL', 'error');
        return;
    }
    
    if (editingToolId) {
        // Edit existing tool
        const index = toolsData.findIndex(t => t.id === editingToolId);
        if (index !== -1) {
            toolsData[index] = {
                ...toolsData[index],
                heading,
                website,
                description
            };
            showToast('Tool updated successfully!', 'success');
        }
    } else {
        // Add new tool
        const newId = Math.max(...toolsData.map(t => t.id), 0) + 1;
        toolsData.push({
            id: newId,
            heading,
            website,
            description
        });
        showToast('Tool added successfully!', 'success');
    }
    
    // Save to Firebase (which will trigger the listener to update UI)
    saveData();
    filterTools();
    renderStats();
    closeToolModal();
}

// Open delete modal
let deletingToolId = null;
function openDeleteModal(id) {
    const tool = toolsData.find(t => t.id === id);
    if (!tool) return;
    
    deletingToolId = id;
    document.getElementById('deleteToolName').textContent = tool.heading;
    document.getElementById('deleteModal').classList.add('active');
}

// Close delete modal
function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    deletingToolId = null;
}

// Confirm delete - Updated to work with Firebase
function confirmDelete() {
    if (!deletingToolId) return;
    
    toolsData = toolsData.filter(t => t.id !== deletingToolId);
    saveData(); // This will trigger the listener to update UI
    closeDeleteModal();
    showToast('Tool deleted successfully!', 'success');
}

// Toggle select tool
function toggleSelectTool(id) {
    const index = selectedTools.indexOf(id);
    if (index === -1) {
        selectedTools.push(id);
    } else {
        selectedTools.splice(index, 1);
    }
    updateBulkActions();
}

// Toggle select all
function toggleSelectAll() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageToolIds = filteredTools.slice(start, end).map(t => t.id);
    
    const allSelected = pageToolIds.every(id => selectedTools.includes(id));
    
    if (allSelected) {
        selectedTools = selectedTools.filter(id => !pageToolIds.includes(id));
    } else {
        pageToolIds.forEach(id => {
            if (!selectedTools.includes(id)) {
                selectedTools.push(id);
            }
        });
    }
    
    renderTable();
}

// Update bulk actions visibility
function updateBulkActions() {
    const bulkActions = document.getElementById('bulkActions');
    const selectedCount = document.getElementById('selectedCount');
    
    if (selectedTools.length > 0) {
        bulkActions.style.display = 'flex';
        selectedCount.textContent = `${selectedTools.length} tool${selectedTools.length > 1 ? 's' : ''} selected`;
    } else {
        bulkActions.style.display = 'none';
    }
}

// Delete selected tools - Updated to work with Firebase
function deleteSelected() {
    if (selectedTools.length === 0) return;
    
    if (confirm(`Are you sure you want to delete ${selectedTools.length} tool(s)?`)) {
        toolsData = toolsData.filter(t => !selectedTools.includes(t.id));
        selectedTools = [];
        saveData(); // This will trigger the listener to update UI
        filterTools();
        renderStats();
        showToast('Selected tools deleted successfully!', 'success');
    }
}

// Clear selection
function clearSelection() {
    selectedTools = [];
    renderTable();
}

// Close all modals
function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
    editingToolId = null;
    deletingToolId = null;
}

// Reset to default data
function resetToDefault() {
    if (confirm('Are you sure you want to reset all tools to default? This will remove all your changes.')) {
        toolsData = [...defaultToolsData];
        saveData();
        filterTools();
        renderStats();
        showToast('Tools reset to default!', 'success');
    }
}

// Export data - Updated to work with current data
function exportData() {
    const exportData = {
        tools: toolsData,
        timestamp: new Date().toISOString(),
        count: toolsData.length
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `ali-decent-tools-${new Date().toISOString().slice(0, 10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showToast(`Exported ${toolsData.length} tools successfully!`, 'success');
}

// Import data - Updated to work with Firebase
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                console.log('Imported data:', imported);
                
                let toolsToImport = [];
                
                // Check different JSON formats
                if (imported.tools && Array.isArray(imported.tools)) {
                    // Format: { tools: [...] }
                    toolsToImport = imported.tools;
                } else if (Array.isArray(imported)) {
                    // Format: [...] (direct array)
                    toolsToImport = imported;
                } else if (imported.heading && imported.website) {
                    // Format: single tool object
                    toolsToImport = [imported];
                } else {
                    throw new Error('Unrecognized JSON format. Expected array of tools or object with "tools" property.');
                }
                
                // Validate tools data
                if (toolsToImport.length === 0) {
                    throw new Error('No tools found in the imported file.');
                }
                
                // Ensure each tool has required fields and proper ID
                toolsToImport = toolsToImport.map((tool, index) => {
                    if (!tool.heading || !tool.website) {
                        throw new Error(`Tool at index ${index} is missing required fields (heading or website).`);
                    }
                    return {
                        id: tool.id || (index + 1),
                        heading: tool.heading,
                        website: tool.website,
                        description: tool.description || ''
                    };
                });
                
                console.log('Processed tools:', toolsToImport);
                
                // Confirm before replacing
                if (confirm(`Import ${toolsToImport.length} tools? This will replace your current ${toolsData.length} tools.`)) {
                    // Replace all tools with imported data
                    toolsData = toolsToImport;
                    await saveData(); // Save to Firebase
                    filterTools();
                    renderStats();
                    showToast(`✅ Successfully imported ${toolsToImport.length} tools!`, 'success');
                }
            } catch (err) {
                console.error('Import error:', err);
                showToast(`❌ Import failed: ${err.message}`, 'error');
            }
        };
        reader.readAsText(file);
    };
    
    input.click();
}

// Show toast notification
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Helper: Get domain from URL
function getDomain(url) {
    try {
        const domain = new URL(url).hostname.replace('www.', '');
        return domain.length > 30 ? domain.substring(0, 27) + '...' : domain;
    } catch {
        return url;
    }
}

// Helper: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
