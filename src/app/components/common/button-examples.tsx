/**
 * Simple Button Component Usage Examples
 */

import Button from "@/app/components/common/button";

export const ButtonExamples = () => {
  return (
    <div className="space-y-6 p-8">
      {/* Basic Usage */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Basic Usage</h3>
        <div className="flex gap-4">
          <Button onClick={() => alert("Filled button!")}>Filled Button</Button>
          <Button variant="outline" onClick={() => alert("Outline button!")}>
            Outline Button
          </Button>
        </div>
      </section>

      {/* Sizes */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Sizes</h3>
        <div className="flex gap-4 items-center">
          <Button size="sm" onClick={() => console.log("Small")}>
            Small
          </Button>
          <Button size="md" onClick={() => console.log("Medium")}>
            Medium
          </Button>
          <Button size="lg" onClick={() => console.log("Large")}>
            Large
          </Button>
        </div>
      </section>

      {/* Full Width */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Full Width</h3>
        <div className="max-w-md space-y-2">
          <Button fullWidth onClick={() => console.log("Full width filled")}>
            Full Width Button
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={() => console.log("Full width outline")}
          >
            Full Width Outline
          </Button>
        </div>
      </section>

      {/* States */}
      <section>
        <h3 className="text-lg font-semibold mb-4">States</h3>
        <div className="flex gap-4">
          <Button onClick={() => console.log("Normal button")}>Normal</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>
    </div>
  );
};

export default ButtonExamples;
