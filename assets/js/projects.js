/**
 * Project data: single source for the home page project grid
 * and the project details page (portfolio-details.html?p=<slug>).
 * To add a project: add an object here and put its images in assets/img/projects/.
 */
window.PROJECTS = (function () {
  const R = 'assets/img/projects/renders/';
  const S = 'assets/img/projects/';

  // Standard 3D garment project: front / side / back / detail / pattern + full slide
  function garment(slug, renderSlug, slide) {
    return {
      cover: R + renderSlug + '-front.jpg',
      hover: R + renderSlug + '-back.jpg',
      gallery: [
        { src: R + renderSlug + '-front.jpg', label: 'Front view' },
        { src: R + renderSlug + '-side.jpg', label: 'Side view' },
        { src: R + renderSlug + '-back.jpg', label: 'Back view' },
        { src: R + renderSlug + '-detail.jpg', label: 'Construction detail' },
        { src: R + renderSlug + '-pattern.jpg', label: '2D pattern (CAD)', wide: true },
        { src: S + slide, label: 'Full presentation slide', wide: true }
      ]
    };
  }

  return [
    Object.assign({
      slug: 'denim-jacket-shorts',
      title: 'Denim Jacket & Shorts',
      category: 'Denim',
      filters: ['denim', 'women'],
      summary: 'Cropped denim jacket with matching shorts: frayed hems, distressed effect and contrast topstitching.',
      description: 'A coordinated denim outfit developed in CLO 3D, featuring a cropped jacket paired with matching shorts. The project highlights garment proportions, denim surface effects, and selected construction details.',
      details: ['Front, side, and back silhouette review', 'Cropped denim jacket and shorts silhouette', 'Frayed hem and waist detailing', 'Distressed denim effect', 'Center-front zipper fly', 'Sleeve cuff with vent', 'Contrast topstitching and denim hardware'],
      tags: ['CLO 3D', 'Denim', 'Wash & Distress']
    }, garment('denim-jacket-shorts', 'denim-jacket-shorts', 'denim-jacket-shorts.jpg')),

    Object.assign({
      slug: 'womens-belted-utility-jacket',
      title: "Women's Belted Utility Jacket",
      category: 'Outerwear',
      filters: ['outerwear', 'women'],
      summary: 'Structured longline utility jacket with statement waist belt and fur-trimmed collar & cuffs.',
      description: "A women's belted utility jacket developed in CLO 3D, featuring a structured silhouette with multiple functional-style pocket details, a statement waist belt, and fur-trimmed collar and cuffs.",
      details: ['Longline utility jacket silhouette', 'Fur-trimmed collar and sleeve cuffs', 'Front chest patch pockets with flaps', 'Lower front patch pockets with strap details', 'Waist belt with buckle and belt loops', 'Decorative strap and ring details on front pockets', 'Leather loop detail at center back', 'Centre back slit at hem'],
      tags: ['CLO 3D', 'Outerwear', 'Womenswear']
    }, garment('womens-belted-utility-jacket', 'womens-belted-utility-jacket', 'womens-belted-utility-jacket.jpg')),

    Object.assign({
      slug: 'padded-jacket',
      title: 'Padded Jacket',
      category: 'Outerwear',
      filters: ['outerwear', 'men'],
      summary: 'Hooded padded jacket with horizontal quilting, zippered pockets and ribbed cuffs & waistband.',
      description: 'A padded jacket developed in CLO 3D, with a focus on the overall outerwear silhouette and visible padded construction. The project presents the jacket from multiple angles and includes selected detail views.',
      details: ['Hood with inner lining', 'Front zipper construction', 'Horizontal quilting details', 'Zippered front pockets', 'Ribbed sleeve cuffs & waistband', 'Contrast colour details'],
      tags: ['CLO 3D', 'Padding', 'Quilting']
    }, garment('padded-jacket', 'padded-jacket', 'padded-jacket.jpg')),

    Object.assign({
      slug: 'butterfly-denim-maternity-set',
      title: 'Butterfly Denim Maternity Set',
      category: 'Denim',
      filters: ['denim', 'women'],
      summary: 'Maternity denim set with a butterfly motif: upper wings behind the neck, lower wings tied at the back.',
      description: 'A denim maternity set featuring a butterfly-inspired design detail. The project combines garment development with a distinctive butterfly element, with the upper wings positioned behind the neck and the lower wings tied at the back to create a visible knot detail.',
      details: ['Denim maternity garment silhouette', 'Butterfly motif at the bust', 'Upper wing attachment behind the neck', 'Lower wings with back tie and knot detail', 'Distressed knee details', 'Denim wash and surface effects'],
      tags: ['CLO 3D', 'Denim', 'Maternity']
    }, garment('butterfly-denim-maternity-set', 'denim-maternity-set', 'denim-maternity-set.jpg')),

    Object.assign({
      slug: 'cropped-jacket-wide-leg-trousers',
      title: 'Cropped Jacket & Wide-Leg Trousers',
      category: 'Womenswear',
      filters: ['women'],
      summary: 'Coordinated outfit with balanced proportions: welt pockets, J-stitch, leg crease and back darts.',
      description: 'A coordinated outfit featuring a cropped jacket and wide-leg trousers, focusing on balanced proportions and key construction details.',
      details: ['Cropped jacket and wide-leg trouser proportions', 'Center-front J-stitch and waist details', 'Center-back label and lapel details', 'Welt pocket construction', 'Center-leg crease detail', 'Back darts'],
      tags: ['CLO 3D', 'Womenswear', 'Tailoring']
    }, garment('cropped-jacket-wide-leg-trousers', 'cropped-jacket-wide-leg', 'cropped-jacket-wide-leg-trousers.jpg')),

    Object.assign({
      slug: 'jumpsuit',
      title: 'Jumpsuit',
      category: 'Womenswear',
      filters: ['women'],
      summary: 'One-piece garment study with halter neckline, side concealed zipper and body-contouring shape.',
      description: 'A jumpsuit developed as a one-piece garment study. The virtual presentation is used to review the overall silhouette, body proportions, and appearance of the garment from multiple angles.',
      details: ['One-piece jumpsuit silhouette', 'Side concealed-zipper closure', 'Body-contouring shape', 'Halter neckline construction', 'Front, side, and back presentation'],
      tags: ['CLO 3D', 'Womenswear', 'One-piece']
    }, garment('jumpsuit', 'jumpsuit', 'jumpsuit.jpg')),

    Object.assign({
      slug: 'hoodie-tshirt-jogger',
      title: 'Hoodie, T-Shirt & Jogger',
      category: 'Knit',
      filters: ['knit', 'men'],
      summary: 'Coordinated knit casualwear set: lined hood, drawcords with eyelets, ribbing and elastic waistband.',
      description: 'A coordinated casualwear set featuring a hoodie, T-shirt, and jogger. The project demonstrates the presentation of multiple garments as a cohesive outfit while reviewing their silhouettes and visible construction details.',
      details: ['Hood and neckline details', 'Eyelets and drawcord details with cord ends', 'Inside-hood details', 'Ribbed cuffs and waistband', 'T-shirt silhouette and proportions', 'Jogger with elasticated waistband', 'Pocket and garment finishing details'],
      tags: ['CLO 3D', 'Knit', 'Casualwear']
    }, garment('hoodie-tshirt-jogger', 'hoodie-tshirt-jogger', 'hoodie-tshirt-jogger.jpg')),

    Object.assign({
      slug: 'kids-dungaree',
      title: 'Kids Dungaree',
      category: 'Kidswear',
      filters: ['kids', 'denim'],
      summary: 'Utility-inspired children\'s dungaree with adjustable straps, metal buckles and hammer loop.',
      description: "A children's dungaree developed as a casual utility-inspired garment. The 3D presentation focuses on the overall shape, proportions, and functional construction details of the dungaree.",
      details: ['Front bib and pocket details', 'Adjustable shoulder straps with metal buckles', 'Side opening with button fastening', 'Functional hammer loop', 'Back diamond-shaped panel detail', 'Contrast topstitching'],
      tags: ['CLO 3D', 'Kidswear', 'Denim']
    }, garment('kids-dungaree', 'kids-dungaree', 'kids-dungaree.jpg')),

    {
      slug: 'virtual-fit-strain-analysis',
      title: 'Virtual Fit & Strain Analysis',
      category: 'Fit Analysis',
      filters: ['fit'],
      summary: 'Strain and fit maps to find high-tension areas that need pattern review before physical sampling.',
      description: 'Virtual fit and strain analysis using CLO 3D to review garment fit, fabric tension, and potential fitting concerns on the avatar. The analysis helps identify areas that may require further pattern review before physical sampling.',
      details: ['Front and back strain-map analysis', 'Review of areas showing higher fabric tension', 'Evaluation of garment fit and body coverage', 'Comparison of fit from different angles', 'Identification of areas for potential pattern review', 'Virtual assessment before physical sampling'],
      tags: ['CLO 3D', 'Strain Map', 'Fit Map'],
      cover: R + 'virtual-fit-front.jpg',
      hover: R + 'virtual-fit-angle.jpg',
      gallery: [
        { src: R + 'virtual-fit-front.jpg', label: 'Strain map: front view' },
        { src: R + 'virtual-fit-back.jpg', label: 'Strain map: back view' },
        { src: R + 'virtual-fit-angle.jpg', label: 'Fit map: angle view' },
        { src: S + 'virtual-fit-strain-analysis.jpg', label: 'Full presentation slide', wide: true }
      ]
    }
  ];
})();
