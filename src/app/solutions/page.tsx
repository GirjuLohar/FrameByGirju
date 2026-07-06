"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const industries = [
  {
    name: "Healthcare",
    description: "Precision diagnostics and patient management systems driven by deep learning algorithms.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8N0mrupHHj_lbr5c3-64IRf3-sthwNCKiqvJ3mMobCE_UYADzey_lGuhDun8DspK_umMrjZ5PsmsK2J_k6PNhYVAnO6DTu8hkw0kaMBNNGtd3pyG4_O8g4ydOVCijxvoqtq42XCHhZU7WJxJYwBIXuj2QhY9Sfsqia2OeUYq5KZfP2u_thJNHGTTJbL8aetYeWQCTg4Jk2W8UPEdnXQLiTweD9IKSZo8VwDTsDx8JrhMxHKA1wg2S6IvRun7TZLRT1LG4TP5WB78",
  },
  {
    name: "Education",
    description: "Adaptive learning platforms that personalize curriculum delivery based on student performance.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwpaSdKzQd3v3TvNaltb-Z1Y4k63Rk-zmegpx2dzcGZ5xCQWljxI-C1l6_ZdMK5Gi0m_hwYrcCUGUzgmPtPDcfY_xquoEBfW-ubLg452VKMpcrGTVpBJG3D1ZhzFOUekCgfWVao5DG2kP7H29TofH6TxH10PjJE6LfRPOcM7NmJ53Axe-w1I-EWe722loz36QEzbL_AiLsibf1x0GanW3kzyihQ9CIUpdaZ2DEEq_YOFpN0gCJdiENaG_3Ty-yq1FW1iJS7hbYeDE",
  },
  {
    name: "Restaurants",
    description: "Predictive inventory management and automated guest reservation systems for high-volume dining.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBW4WPe3EX4G96RfMfoLpJ8fl4fzYn3bXE3U37ZeqieVl7hlJj7dF9VjGZcSk9z2x6pjymvqZZAjbNlc_D1KfCiHtX3wHJwOtNPSfLuw7O9W58LbSfHlosDRVJ_R8Cy0XE2TCPhxwS7fmLGA-JX7ChEC9vdOqdIBl6dMN-LtbTOoHleqicwpcVu2l2bOCC61j4qMxbBSK7lxGpzZVR_BZxKf6hUmGKmktX_di91AwZ2oAeAbgK0ZHVcu99mYP_ZVNNxUm10zghbaO0",
  },
  {
    name: "Gyms",
    description: "AI coaching assistants and retention-focused membership analytics for fitness enterprise hubs.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi5s47aIf3RcxjmqO-zTOOR8YW9_nejhUzPlkZiFfXM0-Q4bYLLD18jaYvhLHaB5Qca2P_YfQTV9Zl_-VaN1akeR8CErzZCszv63hAiN3btk1FsTqXI4yuGo5U1wQPrOTNKndBCMFcEmj5Xb2K6iZF0uotfu1ODD6pfO7yR5tr4tTLers2BA5aUhqjbvLK_utxrZC5RYRf1q82Xey-kCoCfKjO7pVjfua_fO0Kyw86Q0X735yC6zdfkN8oahDb6VrvWlyH7Ry9JVI",
  },
  {
    name: "Hotels",
    description: "Hyper-personalized guest experiences and revenue optimization engines for the hospitality sector.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2AkX9QNznpndduBXhmASlmMq0z-ZnOKDnwh788bpjOFhYZuoLviVEKMM_L_kOAsmzeBOG1itxW06f_041hKGXmhQOXoVcQj5G51ucHWLzjc3fKOGvSesCyZzRpxlyTDxh3N0-50pZZhNnTcWmL7GvcCx5CiqOCCVfMaatKAZ1bkk-j-KYM96Uic5uJ8cUgrm-ndN4hNHiJ_Wxr3aEx4U6E044sgFgvFeG7oKaieyDXLEv9ggwbTBSjatNAauos3ZTnO9WFA-FZ64",
  },
  {
    name: "Real Estate",
    description: "Algorithmic property valuation and virtual touring experiences powered by computer vision.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCae4Ao0DTTkXuuvjbTjwi9VPS1-E_7P3o0V9izolCzbktcHHJRjgYGRO1RU6NNshidv96mr2yXkKaeoPSAUl7zJE7_RvFtPjC1yiS9uv9jpMdVvC6ZOMPckhR33uYTijXt_6d46rl9jBK5yXqWtsYhQ__SYpTm3D8Zy5d7bjsyg4f3eVQrjf4wcr2lhxk_PfLpugLIyOJ3YUm6WZMT4qAL421-hbaNHaO938lzk4oSeckFYAvSPlnZcGRJADK1T-D0NX2Hz98gW4Q",
  },
  {
    name: "Manufacturing",
    description: "Predictive maintenance and supply chain orchestration via IoT-integrated AI nodes.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAw4BPOJeA8J_O4HGEGKe7vohA2u9gLv-cOwRIIET3h71Mg4TuT5SaAL_w9ENbndanvasvUB0dx06puBe-41pteE11TcfougM2PelCLORi9DQUXxjvbQivDjc6ZhDWOaUl9Q7jwoNMckNVSuWRTiuincKypnxeYQ6F43bfKEHMPzbBB5zNTxoYwp6W_gngJ5_kduXtfdBjn_Hu18M32omOkj7HeZ2gsonZWnHXdwRCuHWENKxC5k9_-wnt9iW-amQj80BjaruzlRWo",
  },
  {
    name: "NGOs",
    description: "Automated donor outreach and impact measurement tools to maximize mission effectiveness.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGGWyBSHHYUnMu3ScTSoFj0lpvXidzqK2HX1inIGlLCCHSCXYoaDeFqsjzJXaEn4ceYpTzWCMMaRa2vHMhOwucYqyjwpzMJk4B9QX4StY011zm7fT2PDoTMVFO0102wC3pUistcKEFNwS9DUs23GFQNP39qy2p9Kukvzo-lX9UVBPSgl9eX7a2rCW1Tpq36UTlMzJKYiTOoFv6Yz2f31KJ4YkR5hCKUrcllwRwL-FDiNGS7ZbUS9r_K2n7-q0025rrFWTTugGz4K8",
  },
  {
    name: "Law Firms",
    description: "NLP-based contract analysis and automated legal research systems to accelerate discovery.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpM8wjKWmVNN89iVCtjN_ypojb32CHABH3SWp7dUdbdzk_gCXozHJSyApZApqwf3eKOLjfmqZzsys91qJE2k3e9pRVe98dKrailbrKijI5XehpOcURzneOtCGrVTsORQMPe_UttJFAxIYOKxSuMXI4p7tlPWzKjeE-bX4EpjNRBSmO0RlfPHEq3B5u50WutVNpNC3QhXtl67eTQdjESw7zoVJlFnxd-BVLNjqs2jspeqsEECD2uAj5lmoiH9hDsgp-n64xRByUHco",
  },
  {
    name: "Retail",
    description: "Dynamic pricing engines and personalized e-commerce recommendation models.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv7puXxfU8x_PBUZC_U1oOjRdCquJ1HqTfq2kqnfvXI-SGQpr5fLNCS5nybbmmXB6_8dgVavabwMg6ONYqFUfmFo0QVkV8b3TqnT0u_AtxXFy5l0X1QA2Ghl3oYD5JTMyfxmzLqDtFtb9SzxtlDTjx0KNnpQpztfu7w2BjGqS-keiPtmXtxkLpTqMOmBJKpK-bzWGbz8DkCsapbGFuYYHiAJmVmtVE5K1REcETEi5vk85IwShgrsxHm4Bl_lphlbsjGFDNNBnos6U",
  },
  {
    name: "Creators",
    description: "Generative content tools and automated editing workflows to amplify creative output.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxJYr3uXMXcYlpZI2iKEcY6FSI0d1nIzbMc4TGxr-y9-u53ZlUx5npWBrOIM2Y1sEqu2TzRDHpUcJe6g_ZP4YrHaAuYXO0Ze8zJvcZXlRr616J9acaOAhn1S7-qHIsLsHFnIBr6C_mzaQ20FtwRG1-iUcAkLRt4ilftYiTonZmfLTtlOTP3jRgn5Af5d0nRoLo8RNOAoa0ALHP1FyCevIZG7STxYtzNuw2RKBLLhuxwnv8bAPYxBtI0szwqAieAqS1wPc2QTsxZyE",
  },
  {
    name: "Agencies",
    description: "White-label AI solutions and project orchestration dashboards for client delivery.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCr2doGaYhDmCqgJC2I90_BdGBDoURLnaYcv-2wQVgFnWkheKXodShHbJ_oU9mOd9j5sMR-93oaP1O-_RLcXNTLk9Ug7_dy0hjqWMAD68LORglYmN5x52_GN0e0ofIH-Vv4wCuQ_k8eM1vUtkerz26CSUxs-PYyNNYIF3uP4tR5DrBe2-VrgkKZs2l3QNjGGqGBLTTlfaXxDYH_zhedZem26kCdkXD5o21-n1PEi9Ysd3kqxpc5uEzuhq7Fkml95JPr24-Dlofr46A",
  },
  {
    name: "Small Businesses",
    description: "Affordable CRM automation and 24/7 AI customer service bots for local growth.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBT6tN3hpHItEzYATPg8OfxTaHxXBvuoeWfidubCc2W7CxpO5Rw8BSmYrtExjrlDIUFgXSxO2c004Pp0sUn1LXoyEdoyrc0GFRwUj_lL_RPI4Gx5q7UgXKnJFb7Xf4MNiphj4w3in7YRsXMqDJYZeCLJdLriUD-tThmYf9wBg19MbO2-hT5XExV1wjMYt83CdipGd7WtsJQZV9qAIyfJOyii64aF57Ahch5Q0jjoB9euZ9E594oRlEkjOX94UI-RGVxYba5nRoHdZ8",
  },
  {
    name: "Startups",
    description: "Rapid MVP development and scalable infrastructure for tech-first disruptors.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWZvctDvOr_JbMSKJf5buAZxhZIYKq8Ly7nf8NqATs-bGIUmfKarGjE1dMtXrPRju6PoGfzLCOinPiCjXlOMp3O7huKqFh30sHjd5lX-XoiwPoQ_sO8_axmMsUC0571SnG_9diAf-47DI2weK7qElGyNtRGpczIjuHZyinBhtbSzusTC4DGXN9rwJEevdqzHzGUhBVm7O-IK5ORN2XLqAdCgT2A2g02FSp7eC5v8KAuV0N7_itHU6pJhQCmnDFORJDh9TzwPlgDpQ",
  },
];

export default function SolutionsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-grid py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="z-10 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary-container/10 border border-primary/20 rounded-full text-primary font-heading text-label-caps tracking-widest font-bold uppercase text-[10px]">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                Industry Solutions
              </div>
              <h1 className="font-heading text-display-xl lg:text-[72px] leading-tight text-on-surface">
                AI-Powered Solutions Across <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Every Industry
                </span>
              </h1>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                We deploy custom-engineered AI frameworks that solve sector-specific challenges. From healthcare precision to retail automation, our studio builds the tools of tomorrow, today.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/#contact">
                  <Button className="primary-gradient-btn px-8 py-4 rounded-xl text-white font-bold text-body-lg border-none cursor-pointer h-12">
                    Book a Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/#portfolio">
                  <Button
                    variant="outline"
                    className="border border-outline-variant px-8 py-4 rounded-xl text-on-surface font-semibold hover:bg-surface-container transition-colors cursor-pointer h-12"
                  >
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex justify-center"
            >
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10"></div>
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] -z-10"></div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="w-full max-w-xl"
              >
                <img
                  className="w-full h-auto drop-shadow-2xl select-none"
                  alt="3D isometric digital city nodes layout"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHRHnvJcQoS06_ZrNUnTbcJOVvmMyoseW9Q9xmEANgzCGplIQd9EYfptZdOP3KwsgzufY31QfQ5hk5q7NaGu_Fu41dUOD8qXL2MlaNrbGz4HSxj_Qvxt7L5I1Xsizdp98GDBCvobX9ZIpYoeEFFGpEDxQZyb5pZ_g74dQEXpw8EOpif3BXeaP69lgb1tXKEnWvPzdituXLOIK4GSlg1yt83vbk2kXdN65sy3THJlTObkQKRpY7w6V1u513EJFtnLMwiCHm_PqIyng"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Industries Bento Grid Section */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                Our Expertise Spans Global Markets
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                Select your sector to explore how our AI integration services can optimize your specific workflows and drive unprecedented growth.
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {industries.map((ind, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between dark:bg-surface-container-lowest"
                >
                  <div>
                    <div className="w-16 h-16 mb-6 bg-primary-container/10 rounded-xl flex items-center justify-center">
                      <img
                        className="w-12 h-12 object-contain select-none"
                        alt={`${ind.name} 3D icon illustration`}
                        src={ind.image}
                      />
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-3 text-on-surface">
                      {ind.name}
                    </h3>
                    <p className="text-on-surface-variant font-sans text-body-md leading-relaxed mb-6">
                      {ind.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/#contact"
                      className="group inline-flex items-center gap-1 text-primary font-bold hover:gap-2 transition-all"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Custom Solution CTA Section */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 opacity-40"></div>
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto dark:bg-surface-container"
            >
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                  Don't see your industry?
                </h2>
                <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                  We thrive on solving unique, high-complexity problems that don't fit into a standard box. Our team specializes in engineering bespoke AI architectures from the ground up.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                  <Link href="/#contact">
                    <Button className="primary-gradient-btn text-white px-8 py-4 rounded-xl font-bold text-body-lg border-none cursor-pointer h-12 shadow-lg">
                      Let's build a custom solution
                    </Button>
                  </Link>
                  <Link href="/#contact">
                    <Button
                      variant="outline"
                      className="bg-surface-container-high hover:bg-surface-container-highest transition-colors px-8 py-4 rounded-xl font-semibold text-on-surface h-12"
                    >
                      Speak to an Architect
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
