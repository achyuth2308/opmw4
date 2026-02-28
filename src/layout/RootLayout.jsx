import PropTypes from 'prop-types'
import Navbar from './Navbar'
import Footer from './Footer'
import SceneBackground from '@/components/shared/SceneBackground'

const RootLayout = ({ children }) => {
    return (
        <>
            <SceneBackground />
            <div
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    zIndex: 10,
                }}
            >
                <Navbar />
                <main
                    style={{ flex: 1, paddingTop: 64 }}
                    id="main-content"
                >
                    {children}
                </main>
                <Footer />
            </div>
        </>
    )
}

RootLayout.propTypes = {
    children: PropTypes.node.isRequired,
}

export default RootLayout
