import type { ImageMetadata } from 'astro';
import cloudLottery from '../assets/papers/cloud-lottery.png';
import daisenbot from '../assets/papers/daisenbot.png';
import hdpat from '../assets/papers/hdpat.png';
import luthier from '../assets/papers/luthier.png';
import quco from '../assets/papers/quco.png';
import raindrops from '../assets/papers/raindrops.png';
import waferScaleGpus from '../assets/papers/wafer-scale-gpus.png';
import type { TopicId } from './topics';

export interface Publication {
  /** Short key, used by news.ts to link to this paper. */
  id: string;
  title: string;
  /** Research area from topics.ts. Without one, the paper is listed under "Other work". */
  topic?: TopicId;
  venue: string;
  url: string;
  /** Your own name is emphasized automatically. */
  authors?: string[];
  /** Full reference, shown behind the "Citation" toggle. */
  citation?: string;
  figure?: { src: ImageMetadata; alt: string };
}

/** Newest first. */
export const publications: Publication[] = [
  {
    id: 'akita',
    title: 'Akita: A High Usability Simulation Framework for Computer Architecture',
    topic: 'simulation',
    venue: 'arXiv preprint 2026',
    url: 'https://arxiv.org/abs/2604.28073',
    authors: [
      'Sabila Al Jannat',
      'Ying Li',
      'Mengyang He',
      'Xuzhong Wang',
      'Huizhi Zhao',
      'Jingxiang Sun',
      'Daoxuan Xu',
      'Enze Xu',
      'Yifan Sun',
    ],
    citation:
      'Sabila Al Jannat, Ying Li, Mengyang He, Xuzhong Wang, Huizhi Zhao, Jingxiang Sun, Daoxuan Xu, Enze Xu, and Yifan Sun. 2026. Akita: A High Usability Simulation Framework for Computer Architecture. arXiv:2604.28073.',
  },
  {
    id: 'cloud-lottery',
    title: 'Did You Win the GPU Cloud Lottery? Benchmarking from TFLOPS to Tokens/$',
    topic: 'performance-tooling',
    venue: 'GPGPU 2026',
    url: 'https://doi.org/10.1145/3818671.3818674',
    authors: [
      'Platon Slynko',
      'Jay Lu',
      'Jason Cornick',
      'Laksh Sharma',
      'Shou-Kai Cheng',
      'Benjamin Cornick',
      'Arthur O. Dias dos Santos',
      'Caique Sobral',
      'Carmen Li',
      'Daoxuan Xu',
      'Xinxin Mei',
      'Yifan Sun',
    ],
    citation:
      "Platon Slynko, Jay Lu, Jason Cornick, Laksh Sharma, Shou-Kai Cheng, Benjamin Cornick, Arthur O. Dias dos Santos, Caique Sobral, Carmen Li, Daoxuan Xu, Xinxin Mei, and Yifan Sun. 2026. Did You Win the GPU Cloud Lottery? Benchmarking from TFLOPS to Tokens/$. In Proceedings of the 18th Workshop on General Purpose Processing Using GPU (GPGPU '26). ACM, New York, NY, USA, 8 pages. https://doi.org/10.1145/3818671.3818674",
    figure: {
      src: cloudLottery,
      alt: 'Histograms of compute throughput and memory bandwidth for H200 GPUs from three cloud providers. Bandwidth forms two separate groups.',
    },
  },
  {
    id: 'quco',
    title:
      'QuCo: Efficient and Flexible Hardware-Driven Automatic Configuration of Tile Transfers in GPUs',
    topic: 'gpu-architecture',
    venue: 'HPCA 2026',
    url: 'https://ieeexplore.ieee.org/document/11408440',
    authors: [
      'Nicolas Meseguer',
      'Daoxuan Xu',
      'Yifan Sun',
      'Michael Pellauer',
      'José L. Abellán',
      'Manuel E. Acacio',
    ],
    figure: {
      src: quco,
      alt: 'GPU block diagram with the QuCo unit attached to the command processor, containing a RISC-V core, ROM, data buffer, and GPU spec table.',
    },
  },
  {
    id: 'hdpat',
    title: 'HDPAT: Hierarchical Distributed Page Address Translation for Wafer-Scale GPUs',
    topic: 'gpu-architecture',
    venue: 'HPCA 2026',
    url: 'https://ieeexplore.ieee.org/document/11408538',
    authors: ['Daoxuan Xu', 'Ying Li', 'Yuwei Sun', 'Jie Ren', 'Yifan Sun'],
    figure: {
      src: hdpat,
      alt: 'Address translation flow on a wafer-scale GPU, from a requesting tile through peer tiles to the redirection table and page table walk in the IOMMU.',
    },
  },
  {
    id: 'daisenbot',
    title:
      'DaisenBot: Human-AI Collaboration in GPU Performance Analysis with Multi-Modal AI Assistant',
    topic: 'ml-for-architecture',
    venue: 'CAMS 2025',
    authors: ['Enze Xu', 'Jeremy Coonley', 'Daoxuan Xu', 'Yifan Sun'],
    url: 'https://sarchlab.org/cams25/DaisenBot-%20Human-AI%20Collaboration%20in%20GPU%20Performance%20Analysis%20with%20Multi-Modal%20AI%20Assistant.pdf',
    figure: {
      src: daisenbot,
      alt: 'Daisen visualization panels shown side by side with the DaisenBot chat panels.',
    },
  },
  {
    id: 'luthier',
    title: 'Luthier: A Dynamic Binary Instrumentation Framework Targeting AMD GPUs',
    topic: 'performance-tooling',
    venue: 'ISPASS 2025',
    url: 'https://ieeexplore.ieee.org/document/11096405',
    authors: [
      'Matin Raayai Ardakani',
      'Andrew Nguyen',
      'Ivan Rosales',
      'Daoxuan Xu',
      'Yuwei Sun',
      'Yifan Sun',
      'David Kaeli',
      'Norm Rubin',
    ],
    citation:
      'M. Raayai-Ardakani et al., "Luthier: A Dynamic Binary Instrumentation Framework Targeting AMD GPUs," 2025 IEEE International Symposium on Performance Analysis of Systems and Software (ISPASS), Ghent, Belgium, 2025, pp. 137-149, doi: 10.1109/ISPASS64960.2025.00022.',
    figure: {
      src: luthier,
      alt: 'Instrumentation workflow across the ROCm runtime, the tooling library, and the instrumentation tool.',
    },
  },
  {
    id: 'wafer-scale-gpus',
    title: 'Exploring the Wafer-Scale GPUs',
    topic: 'gpu-architecture',
    venue: 'GPGPU 2025',
    url: 'https://dl.acm.org/doi/pdf/10.1145/3725798.3725800',
    authors: ['Daoxuan Xu', 'Le Xu', 'Jie Ren', 'Yifan Sun'],
    citation:
      "Daoxuan Xu, Le Xu, Jie Ren, and Yifan Sun. 2025. Exploring the Wafer-Scale GPUs. In Proceedings of the 17th Workshop on General Purpose Processing Using GPU (GPGPU '25). Association for Computing Machinery, New York, NY, USA, 8–13. https://doi.org/10.1145/3725798.3725800",
    figure: {
      src: waferScaleGpus,
      alt: 'Wafer-scale GPU hierarchy, zooming out from compute units and caches to a GPU module with HBM, then to the full wafer with a CPU at the center.',
    },
  },
  {
    id: 'raindrops',
    title: 'Impact of Raindrops on Camera-Based Detection in Software-Defined Vehicles',
    venue: 'MOST 2024',
    url: 'https://wmit-pages-prod.s3.amazonaws.com/wp-content/uploads/sites/13/2024/03/19170923/MOST24-Raindrop.pdf',
    authors: ['Y. Luo', 'D. Xu', 'G. Zhou', 'Y. Sun', 'S. Lu'],
    citation:
      'Y. Luo, D. Xu, G. Zhou, Y. Sun and S. Lu, "Impact of Raindrops on Camera-Based Detection in Software-Defined Vehicles," 2024 IEEE International Conference on Mobility, Operations, Services and Technologies (MOST), Dallas, TX, USA, 2024, pp. 193-205, doi: 10.1109/MOST60774.2024.00028.',
    figure: {
      src: raindrops,
      alt: 'Study overview: qualitative analysis, quantitative analysis, and solutions for raindrops on vehicle cameras.',
    },
  },
];
