import { AnimatePresence, motion } from "framer-motion";
import appImages from "~/assets/images";
import { appCopyRight } from "~/utils/constants";

/**
 * @author traj3ctory
 * @function @LoadingScreen
 **/

const LoadingScreen = () => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="loading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, zIndex: 9999 }}
      >
        <section className="loading_section">
          <div className="wrapper_loader">
            <img src={appImages.brand} width={70} />
            <div className="snippet my-10" data-title="dot-overtaking">
              <div className="stage filter-contrast">
                <div className="dot-overtaking" />
              </div>
            </div>
            <h6 data-testid="appName" className="italic font-medium">
              {appCopyRight}
            </h6>
          </div>
        </section>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
