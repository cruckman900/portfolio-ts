// PageTransition.tsx
import { motion, useReducedMotion } from 'framer-motion'
import { useRouter } from 'next/router'

interface Props {
  children: React.ReactNode;
}

const PageTransition: React.FC<Props> = ({ children }) => {
  const router = useRouter()
  const reduceMotion = useReducedMotion()
  const pagePath = router.asPath.split(/[?#]/)[0]

  return (
    <motion.div
      key={pagePath}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.3 }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
