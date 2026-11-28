/**
 * Solomon Building Materials — Product Categories
 */

import mdfRawBoardImg from '../assets/products/mdf-raw-board.jpg';
import edgeBindingPvcImg from '../assets/products/edge-binding-pvc.jpg';
import mainGate from '../assets/products/maingate-primery.jpg';
import hingeHydraulicImg from '../assets/products/hinge-hydraulic.jpg';
import drawerHandlesImg from '../assets/products/drawer-handles.jpg';
import midoSealerImg from '../assets/products/mido-sealer.jpg';

export const featuredCategories = [
  {
    id: "mdf-wood-boards",
    slug: "mdf-wood-boards",
    title: {
      en: "MDF & Wood Boards",
      am: "የMDF & የእንጨት ቦርድ" // TODO: translate
    },
    description: {
      en: "Raw MDF, laminated and different thickness",
      am: "ልሙጥ MDF፣ laminate የለበሰ እና ይተለያይ ወፍረት" // TODO: translate
    },
    image: mdfRawBoardImg,
    badge: {
      en: "Core Boards",
      am: "Core Boards" // TODO: translate
    }
  },
  {
    id: "edge-banding",
    slug: "edge-banding",
    title: {
      en: "Edge Banding (PVC & UV)",
      am: "ጠርዝ ማሳመሪያ"// TODO: translate
    },
    description: {
      en: "Standard PVC edge banding and mirror high-gloss UV edge banding color-matched for decorative panels.",
      am: "ለጌጣጌጥ ፓነሎች ቀለም ተስማሚ የሆኑ መደበኛ የPVC የጠርዝ ማስዋቢያዎችን እና አንጸባርቂ ከፍተኛ ጥራት ያላቸውን UV የጠርዝ ማስዋቢያዎችን እናቀርባለን።" // TODO: translate
    },
    image: edgeBindingPvcImg,
    badge: {
      en: "Finishing",
      am: "ማጠናቀቂያ" // TODO: translate
    }
  },
  {
    id: "wood-paints-adhesives",
    slug: "wood-paints-adhesives",
    title: {
      en: "Wood Paints & Adhesives",
      am: "የእንጨት ቀለሞች እና ማታበኪያዎች" // TODO: translate
    },
    description: {
      en: "Adhesives, Wood Glues, and Wood Paints",
      am: "የእንጨት ማጣበቂያዎች እና ቀለሞች" // TODO: translate
    },
    image: midoSealerImg,
    badge: {
      en: "Paints & Glue",
      am: "ማጣበቂያዎች እና ቀለሞች" // TODO: translate
    }
  },
  {
    id: "hinges-sliders",
    slug: "hinges-sliders",
    title: {
      en: "Hinges & Sliders",
      am: "ማጠፍያ እና ማንሸራተችዎት" // TODO: translate
    },
    description: {
      en: "Concealed hydraulic soft-close hinges and heavy-duty telescopic ball-bearing drawer runners.",
      am: "በዝግታ የሚዘጉ የተደበቁ ማጠፊያዎች እና ለስላሳ እንቅስቃሴ ያላቸው የመሳቢያ ማንሸራተቻዎች።" // TODO: translate
    },
    image: hingeHydraulicImg,
    badge: {
      en: "Motion Hardware",
      am: "Motion Hardware" // TODO: translate
    }
  },
  {
    id: "handles-accessories",
    slug: "handles-accessories",
    title: {
      en: "Handles & Accessories",
      am: "እጀታዎች እና አክሰሰሪዎች " // TODO: translate
    },
    description: {
      en: "Modern drawer handles, silver aluminum pulls, and cabinet accessories.",
      am: "ዘመናዊ የመሳብያ እጀታዎችህ እና አሰሰሪዎች." // TODO: translate
    },
    image: drawerHandlesImg,
    badge: {
      en: "Hardware & Trim",
      am: "Hardware & Trim" // TODO: translate
    }
  },
  {
    id: "door-handle",
    slug: "door-handle",
    title: {
      en: "Main Gate & Internal Door Handles",
      am: "የዋና በር መግቢያ እና የ ወስት በር መግቢያ እጀታዎች።" // TODO: translate
    },
    description: {
      en: "Decorative and quality door handle for both external and internal doors.",
      am: "ወበት እና ተራት ያላችው የ በር እጀታዎች" // TODO: translate
    },
    image: mainGate,
    badge: {
      en: "Door Handle",
      am: "የበር እጀታዎች" // TODO: translate
    }
  }
];

export const productCategories = [
  {
    id: "all",
    slug: "all",
    name: {
      en: "All",
      am: "ሁሉንም" // TODO: translate
    }
  },
  {
    id: "mdf-wood-boards",
    slug: "mdf-wood-boards",
    name: {
      en: "MDF & Wood Boards",
      am: "የMDF & የእንጨት ቦርዶች" // TODO: translate
    }
  },
  {
    id: "edge-banding",
    slug: "edge-banding",
    name: {
      en: "Edge Banding (PVC & UV)",
      am: "ጠርዝ ማሳመሪያዎት (PVC & UV)" // TODO: translate
    }
  },
  {
    id: "wood-paints-adhesives",
    slug: "wood-paints-adhesives",
    name: {
      en: "Wood Paints & Adhesives",
      am: "የእንጨት ቀለም እና ማጣበኪያዎች" // TODO: translate
    }
  },
  {
    id: "hinges-sliders",
    slug: "hinges-sliders",
    name: {
      en: "Hinges & Sliders",
      am: "ማተፍያ እና ማንሸራተቻ" // TODO: translate
    }
  },
  {
    id: "handles-accessories",
    slug: "handles-accessories",
    name: {
      en: "Handles & Accessories",
      am: "እጀታዎት እና አክሰሰሪዎች" // TODO: translate
    }
  },
  {
    id: "door-handle",
    slug: "door-handle",
    name: {
      en: "Main Gate & Internal Door Handles",
      am: "የዋና በር መግቢያ እና የ ወስት በር መግቢያ እጀታዎች።" // TODO: translate
    }
  }
];
