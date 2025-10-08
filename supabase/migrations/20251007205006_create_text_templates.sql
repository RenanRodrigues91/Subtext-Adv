/*
  # Text Replacement Templates System

  1. New Tables
    - `templates`
      - `id` (uuid, primary key) - Unique identifier for each template
      - `name` (text) - Template name for easy identification
      - `original_text` (text) - The base text with placeholders
      - `created_at` (timestamptz) - When template was created
      - `updated_at` (timestamptz) - Last modification timestamp
      - `user_id` (uuid) - Owner of the template
    
    - `replacements`
      - `id` (uuid, primary key) - Unique identifier for each replacement
      - `template_id` (uuid, foreign key) - References templates table
      - `field_name` (text) - Name of the field (e.g., "Nome Completo", "Número do Processo")
      - `placeholder` (text) - The placeholder text in template (e.g., "[NOME]", "[PROCESSO]")
      - `replacement_value` (text) - The actual value to replace placeholder with
      - `created_at` (timestamptz) - When replacement was created

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own data
    
  3. Important Notes
    - Templates can have multiple replacements through the template_id foreign key
    - Each replacement is linked to a specific template
    - Users can only access their own templates and replacements
*/

-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  original_text text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Create replacements table
CREATE TABLE IF NOT EXISTS replacements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid REFERENCES templates(id) ON DELETE CASCADE NOT NULL,
  field_name text NOT NULL,
  placeholder text NOT NULL,
  replacement_value text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE replacements ENABLE ROW LEVEL SECURITY;

-- Templates policies
CREATE POLICY "Users can view own templates"
  ON templates FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own templates"
  ON templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own templates"
  ON templates FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own templates"
  ON templates FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Replacements policies
CREATE POLICY "Users can view own replacements"
  ON replacements FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM templates
      WHERE templates.id = replacements.template_id
      AND templates.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own replacements"
  ON replacements FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM templates
      WHERE templates.id = replacements.template_id
      AND templates.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own replacements"
  ON replacements FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM templates
      WHERE templates.id = replacements.template_id
      AND templates.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM templates
      WHERE templates.id = replacements.template_id
      AND templates.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own replacements"
  ON replacements FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM templates
      WHERE templates.id = replacements.template_id
      AND templates.user_id = auth.uid()
    )
  );

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_replacements_template_id ON replacements(template_id);
CREATE INDEX IF NOT EXISTS idx_templates_user_id ON templates(user_id);