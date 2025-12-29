import { UserProfile } from '@clerk/nextjs';

export default function Home() {
    return (
        <div className={'lg:max-w-[1080px] flex flex-col w-full'}>
            <UserProfile
                // path={'/'}
                routing={'virtual'}
                appearance={{
                    elements: {
                        rootBox: {
                            width: '100%',
                            height: '100vh',
                            borderColor: 'transparent'
                        },
                        cardBox: {
                            width: '100%',
                            height: '100%',
                            maxWidth: '100%',
                            boxShadow: 'none',
                            borderRadius: '0px'
                        },
                        pageScrollBox: {
                            // borderRadius: '0px'
                        },
                        navbar: {
                            paddingLeft: '5px',
                            paddingRight: '5px'
                            // display: 'none'
                        },
                        footer: {
                            display: 'none !important'
                        },
                        navbarMobileMenuRow: {
                            // display: 'none !important'
                        }
                    }
                }}
            />
        </div>
    );
}
