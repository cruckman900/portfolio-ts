import { Html, Head, Main, NextScript } from 'next/document'
import { fontVariables } from '@/lib/fonts'

export default function Document() {
    return (
        <Html className={fontVariables}>
            <Head>
                {/* Meta & SEO */}
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="Poetic survival platform from Rayland, Ohio—memoirs, glitch art, ambient guitar, and expressive full-stack engineering." />
                <link rel="canonical" href="https://lineardescent.netlify.app" />
                <link rel="icon" type="image/png" href="/favicon.png" />

                {/* Open Graph */}
                <meta property="og:title" content="LinearDescent | Poetic Survival Through Code, Art & Memoir" />
                <meta property="og:description" content="Memoirs, glitch art, ambient guitar, and expressive full-stack engineering from Rayland, Ohio." />
                <meta property="og:image" content="https://lineardescent.netlify.app/og-image.png" />
                <meta property="og:url" content="https://lineardescent.netlify.app" />
                <meta property="og:type" content="website" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="LinearDescent | Poetic Survival Through Code, Art & Memoir" />
                <meta name="twitter:description" content="Memoirs, glitch art, ambient guitar, and expressive full-stack engineering from Rayland, Ohio." />
                <meta name="twitter:image" content="https://lineardescent.netlify.app/og-image.png" />

                {/* Preload Images */}
                <link rel="preload" as="image" href="/og-image.png" />

                {/* hero images */}
                <link rel="preload" as="image" href="/images/light_hero.png" />
                <link rel="preload" as="image" href="/images/dark_hero.png" />
                <link rel="preload" as="image" href="/images/hazard_hero.png" />
                <link rel="preload" as="image" href="/images/brownstone_hero.png" />
                <link rel="preload" as="image" href="/images/midnight_hero.png" />
                <link rel="preload" as="image" href="/images/slate_hero.png" />
                <link rel="preload" as="image" href="/images/purple_hero.png" />
                <link rel="preload" as="image" href="/images/pink_hero.png" />
                <link rel="preload" as="image" href="/images/green_hero.png" />
                <link rel="preload" as="image" href="/images/red_hero.png" />

                {/* book covers */}
                {/* failure at fifty /}
                <link rel="preload" as="image" href="/images/Book Covers/failure-at-fifty-3d.png" />
                <link rel="preload" as="image" href="/images/Book Covers/faf-front.jpg" />
                <link rel="preload" as="image" href="/images/Book Covers/faf-back.jpg" />

                {/* fifty-one ways to lie */}
                <link rel="preload" as="image" href="/images/Book Covers/fiftyone-ways-to-lie-3d.png" />
                <link rel="preload" as="image" href="/images/Book Covers/fowtl-front.jpg" />
                <link rel="preload" as="image" href="/images/Book Covers/fowtl-back.jpg" />

                {/* better life beyond fifty */}
                <link rel="preload" as="image" href="/images/Book Covers/better-life-beyond-fifty-3d.png" />
                <link rel="preload" as="image" href="/images/Book Covers/blbf-front.jpg" />
                <link rel="preload" as="image" href="/images/Book Covers/blbf-back.jpg" />

                {/* project badges */}
                <link rel="preload" as="image" href="/images/Project Badges/LinearDescent_Badge.png" />
                <link rel="preload" as="image" href="/images/Project Badges/BusinessAsUsual_Badge.png" />
                <link rel="preload" as="image" href="/images/Project Badges/NEXTRiff_Badge.png" />
                <link rel="preload" as="image" href="/images/Project Badges/ServicesByFriends_Badge.png" />
                <link rel="preload" as="image" href="/images/Project Badges/ThemeSwitcher_Badge.png" />
                <link rel="preload" as="image" href="/images/Project Badges/BetterBlog_Badge.png" />

                {/* project screenshots */}
                {/* bau admin (admin) */}
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/SplashScreen.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Login.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/LoggedIn.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ProvisionCompany(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ProvisionCompany(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ViewCompanies.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/MergeCompanies.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ModuleUsage(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ModuleUsage(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/AddUser(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/AddUser(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/AddUser(3).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/ManageUsers.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/TranslationEditor(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/TranslationEditor(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Health(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Health(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Metrics(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Metrics(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Logs(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Logs(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/DependencyScan.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Settings.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Admin/Settings(gold).png" />
                {/* bau client (web) */}
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/SplashScreen(top).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/SplashScreen(bottom).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/SplashScreen(top-japanese).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Dashboard.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Home).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Home-german).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(UserManagement).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(AuditLogs).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Notifications).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-1a).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-1b).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-2a).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-2b).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-3).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(DataImport-4).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Reporting).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Integrations).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Integrations-hazard-dark).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Platform(Localization).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(general-gold-dark).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(security-jade-light).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(email).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(notifications).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(backup).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(advanced).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/PlatformSettings(advanced-hindi).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Dashboard(learning-notifications).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Dashboard(ai-assistant).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Dashboard(time-clock-punch-in).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Dashboard(profile-menu).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/UserProfile(personal-information).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/UserProfile(preferences).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/UserProfile(security).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/UserProfile(activity).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/CustomThemes.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Notifications.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Help&Support.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/Help&Support(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Web/Client/HR(Home).png" />

                {/* bau client (android) */}
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/Dashboard.gif" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/HazardTheme.gif" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/HRLanding.gif" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/NavigationDrawer.gif" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/SteelTheme.gif" />
                <link rel="preload" as="image" href="/images/Project Screenshots/BusinessAsUsual/Android/ThemeDrawer.gif" />

                {/* nextriff */}
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/SplashScreen.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Home.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/About(1).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/About(2).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/About(3).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Help.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Register.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Login.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/ForgotPassword.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(menu).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Settings.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Instrument-Tuning-guitar).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Instrument-Tuning-drums).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Score-Measure).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Fretboard).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Keyboard).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Drums).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Playback).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Workspace(Metadata).png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Tab.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Staff.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Combined.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/Print.png" />
                <link rel="preload" as="image" href="/images/Project Screenshots/NextRiff/NoteEditor.png" />

                {/* Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "WebPage",
                            "name": "LinearDescent - Portfolio",
                            "description": "Multidisciplinary engineer, author, and legal advocate"
                        }),
                    }}
                />

                {/* Font Awesome */}
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
