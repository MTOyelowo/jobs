/**
 * SectionHeader Component Usage Examples
 */

import SectionHeader from "@/app/components/common/section-header";

export const SectionHeaderExamples = () => {
  return (
    <div className="space-y-12 p-8">
      {/* Basic Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Basic Usage</h2>
        <SectionHeader
          header="Default Section Header"
          subtitle="This is a subtitle with default settings"
        />
      </section>

      {/* Different Sizes */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Header Sizes</h2>

        <SectionHeader
          header="Small Header"
          subtitle="Small header with subtitle"
          headerSize="sm"
          subtitleSize="sm"
        />

        <SectionHeader
          header="Medium Header"
          subtitle="Medium header with subtitle"
          headerSize="md"
          subtitleSize="md"
        />

        <SectionHeader
          header="Large Header"
          subtitle="Large header with subtitle"
          headerSize="lg"
          subtitleSize="lg"
        />

        <SectionHeader
          header="Extra Large Header"
          subtitle="Extra large header with subtitle"
          headerSize="xl"
          subtitleSize="xl"
        />

        <SectionHeader
          header="2XL Header"
          subtitle="2XL header for major sections"
          headerSize="2xl"
          subtitleSize="lg"
        />

        <SectionHeader
          header="3XL Hero Header"
          subtitle="3XL header perfect for hero sections"
          headerSize="3xl"
          subtitleSize="xl"
        />
      </section>

      {/* Different Alignments */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Text Alignment</h2>

        <SectionHeader
          header="Left Aligned Header"
          subtitle="This header is aligned to the left"
          alignment="left"
        />

        <SectionHeader
          header="Center Aligned Header"
          subtitle="This header is centered (default)"
          alignment="center"
        />

        <SectionHeader
          header="Right Aligned Header"
          subtitle="This header is aligned to the right"
          alignment="right"
        />
      </section>

      {/* Different Gaps */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Gap Sizes</h2>

        <SectionHeader
          header="Small Gap"
          subtitle="Small gap between header and subtitle"
          gap="sm"
        />

        <SectionHeader
          header="Medium Gap"
          subtitle="Medium gap between header and subtitle (default)"
          gap="md"
        />

        <SectionHeader
          header="Large Gap"
          subtitle="Large gap between header and subtitle"
          gap="lg"
        />

        <SectionHeader
          header="Extra Large Gap"
          subtitle="Extra large gap between header and subtitle"
          gap="xl"
        />
      </section>

      {/* Custom Colors */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Custom Colors</h2>

        <SectionHeader
          header="Blue Header"
          subtitle="Blue header with gray subtitle"
          headerColor="#2563EB"
          subtitleColor="#6B7280"
        />

        <SectionHeader
          header="Green Header"
          subtitle="Green header with custom subtitle color"
          headerColor="#059669"
          subtitleColor="#047857"
        />
      </section>

      {/* Custom Classes */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Custom Styling</h2>

        <SectionHeader
          header="Custom Styled Header"
          subtitle="With custom classes for advanced styling"
          headerClassName="text-purple-600 underline decoration-purple-300"
          subtitleClassName="text-gray-500 italic"
          containerClassName="bg-gray-50 p-6 rounded-lg"
        />
      </section>

      {/* Header Only */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Header Only</h2>

        <SectionHeader
          header="Just a Header"
          headerSize="2xl"
          alignment="left"
        />
      </section>

      {/* Real-world Examples */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold">Real-world Examples</h2>

        {/* Hero Section Style */}
        <div className="bg-blue-600 text-white p-12 rounded-lg">
          <SectionHeader
            header="Welcome to Our Platform"
            subtitle="Build amazing products with our powerful tools and services"
            headerSize="3xl"
            subtitleSize="xl"
            alignment="center"
            gap="lg"
            headerColor="white"
            subtitleColor="white"
          />
        </div>

        {/* Features Section Style */}
        <SectionHeader
          header="Features"
          subtitle="Everything you need to succeed"
          headerSize="2xl"
          subtitleSize="lg"
          alignment="center"
          gap="md"
          headerClassName="text-gray-900"
          subtitleClassName="text-gray-600"
        />

        {/* About Section Style */}
        <SectionHeader
          header="About Our Company"
          subtitle="We've been building great software for over a decade"
          headerSize="xl"
          subtitleSize="md"
          alignment="left"
          gap="sm"
          headerClassName="text-gray-800"
          subtitleClassName="text-gray-600"
        />
      </section>
    </div>
  );
};

export default SectionHeaderExamples;
