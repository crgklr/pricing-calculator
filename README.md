# Metal Fabrication Price Calculator

A comprehensive, interactive price calculator for metal fabrication projects that provides accurate, real-time estimates based on material type, dimensions, labor, finishes, and shipping costs.

## Features

### 🏗️ Core Functionality
- **Material Selection**: 19 different materials with accurate density and cost data
- **Thickness Options**: Custom input with quick-select buttons for common thicknesses
- **Dimension Input**: Length and width with metric/imperial unit conversion
- **Finish Options**: Multiple finish types with custom pricing options
- **Labor Calculation**: Configurable labor rates with complexity multipliers
- **Shipping Options**: Flatbed shipping or local pickup
- **Markup Support**: Configurable markup percentage

### 🎨 User Interface
- **Modern Design**: Clean, professional interface inspired by PCBWay's pricing tool
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant calculation updates as inputs change
- **Interactive Elements**: Tooltips, quick-select buttons, and unit toggles
- **Visual Feedback**: Hover effects and smooth animations

### 📊 Calculation Features
- **Weight Calculation**: Automatic weight calculation based on material density
- **Surface Area**: Automatic surface area calculation for finish pricing
- **Volume Calculation**: Precise volume calculations for material costing
- **Cost Breakdown**: Detailed breakdown of all cost components
- **Export Functionality**: Generate and download detailed quotes

## Materials Supported

### Stainless Steel
- 304, 305, 316, 316L, 409, 421, 430 Stainless Steel

### Aluminum
- 6061, 5052, 7075 Aluminum

### Specialty Metals
- Titanium 6Al4V
- Copper (110, 102, 101, 120)
- Brass (Free Cutting, Red, Naval)

## Pricing Structure

### Material Costs (per pound)
- Stainless Steel: $1.66 - $3.65/lb
- Aluminum: $0.87 - $1.33/lb
- Titanium: $10.50/lb
- Copper: $3.30/lb
- Brass: $2.25 - $2.75/lb

### Finish Options (per square foot)
- Powder Coating: $15/sq ft
- Anodizing: $8/sq ft
- Chrome Plating: $25/sq ft
- Zinc Plating: $5/sq ft
- Custom finishes available

### Labor Rates
- Range: $21.74 - $30.00/hour
- Complexity multipliers: 1.0x (Basic) to 2.0x (Very Complex)

### Shipping
- Flatbed shipping: $1.75 - $4.25/mile
- Local pickup: No charge

## Usage

### Basic Workflow
1. **Select Material**: Choose from the dropdown menu
2. **Set Thickness**: Use quick-select buttons or enter custom value
3. **Enter Dimensions**: Input length and width (inches or mm)
4. **Choose Finish**: Select finish type or enter custom pricing
5. **Configure Labor**: Set hours, rate, and complexity
6. **Set Shipping**: Choose shipping type and distance
7. **Review Results**: See real-time cost breakdown

### Example Calculation
Using the example from the project brief:
- **Material**: 304 Stainless Steel ($1.66/lb)
- **Thickness**: 0.125"
- **Dimensions**: 48" × 24"
- **Finish**: Powder coating ($15/sq ft)
- **Labor**: 3 hours at $25/hr, Moderate complexity (1.25x)
- **Shipping**: 100 miles at $2/mile

**Results**:
- Volume: 144 cu in
- Weight: 41.62 lbs
- Material Cost: $69.08
- Surface Area: 16 sq ft
- Finish Cost: $240.00
- Labor Cost: $93.75
- Shipping Cost: $200.00
- **Total Cost**: $602.83

## Technical Details

### File Structure
```
pricing-calculator/
├── index.html   # Main HTML structure
├── app.css      # Active styling (liquid-glass/material-inspired)
├── script.js    # SPA logic, calculations, navigation
├── favicon.svg  # App icon
└── README.md    # Project documentation
```

### Technologies Used
- **HTML5**: Semantic structure and form elements
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Class-based architecture with real-time calculations
- **Font Awesome**: Icons for enhanced UI
- **Responsive Design**: Mobile-first approach

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Installation

1. Clone or download the project files
2. Open `index.html` in a web browser
3. No additional dependencies or build process required

## Customization

### Adding New Materials
Edit the material options in `index.html`:
```html
<option value="new_material" data-density="0.XXX" data-cost="X.XX">
    New Material - $X.XX/lb
</option>
```

### Modifying Pricing
Update the `data-cost` attributes in the HTML for materials and finishes to reflect current pricing.

### Adding Finish Types
Add new finish options to the finish select dropdown:
```html
<option value="new_finish" data-cost="X.XX">New Finish - $X.XX/sq ft</option>
```

## Features in Detail

### Real-time Calculations
- All calculations update automatically as inputs change
- No need to click "Calculate" button (though available for convenience)
- Instant feedback on cost changes

### Unit Conversion
- Toggle between inches and millimeters
- Automatic conversion of existing values
- Maintains precision in calculations

### Export Functionality
- Generate detailed quote as text file
- Includes all project specifications
- Professional formatting for client presentation

### Responsive Design
- Adapts to different screen sizes
- Touch-friendly interface on mobile
- Optimized layout for all devices

## Future Enhancements

Potential improvements for future versions:
- PDF export functionality
- Save/load project configurations
- Multiple project comparison
- Advanced material properties
- Integration with inventory systems
- Customer management features

## License

This project is open source and available under the MIT License.

## Support

For questions or feature requests, please contact the development team.

---

**Note**: This calculator provides estimates based on the specified pricing structure. Actual costs may vary based on market conditions, quantity discounts, and other factors. Always verify pricing with your supplier before making business decisions.
