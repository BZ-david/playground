/**
 * Comparison Route – Visual Regression Testing
 * Displays demo's RenderHtml (Tailwind) with test cases
 */
import RenderHtmlTailwind from "~/components/RenderHtml/RenderHtml";

const sampleText = `
  <p>We don't have a direct relationship with Aranga, as the coop leaders only speak Swahili. Frank and Rebecca keep the relationship with them, and are more than willing to get you in touch with them directly for questions and inquiries about their coffee, farming standards, processing methods - and anything else.</p>
  <p style="margin-top: 1rem;"><strong>ABOUT- Aranga</strong></p>
  <p>(thissideup.coffee/aranga)</p>
`;

export function ComparisonRoute() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-8">
        RenderHtml: Tailwind Migration
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tailwind Version (demo) */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4 text-brand">
            Tailwind Version (demo)
          </h2>
          <RenderHtmlTailwind text={sampleText} align="left" />
        </div>

        {/* Original Notes */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4 text-brand">
            Specifications
          </h2>
          <div className="space-y-3 text-sm text-gray-700">
            <p>
              <strong>Component:</strong> RenderHtml (Tailwind version)
            </p>
            <p>
              <strong>Features:</strong>
            </p>
            <ul className="list-disc list-inside ml-2">
              <li>Collapse at full line boundaries (no text cutting)</li>
              <li>Top-right "VER MENOS" when expanded</li>
              <li>Bottom-right "VER MÁS" when collapsed</li>
              <li>Smooth transitions and hover states</li>
              <li>Responsive layout (left, center, right align)</li>
              <li>Wine theme variant support</li>
            </ul>
            <p>
              <strong>Migration:</strong> Styled-components → Tailwind CSS
            </p>
            <p>
              <strong>Props API:</strong> Fully compatible with original DSI
              version
            </p>
          </div>
        </div>
      </div>

      {/* Test Content */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4 text-brand">
          Additional Test Cases
        </h2>
        <div className="space-y-8">
          {/* Test 1: Short content (no overflow) */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800">
              Test 1: Short content (no expand button)
            </h3>
            <RenderHtmlTailwind text="<p>Short content.</p>" align="left" />
          </div>

          {/* Test 2: Center aligned */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800">
              Test 2: Center aligned
            </h3>
            <RenderHtmlTailwind text={sampleText} align="center" />
          </div>

          {/* Test 3: Wine variant */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800">
              Test 3: Wine variant
            </h3>
            <RenderHtmlTailwind text={sampleText} align="left" wine />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComparisonRoute;
