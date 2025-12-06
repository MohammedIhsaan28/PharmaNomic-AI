'use client';

import { useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { countries } from '@/lib/countries';
import { Loader2, Search, UploadCloud, X } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Search className="mr-2" />
          Start Analysis
        </>
      )}
    </Button>
  );
}

type AnalysisFormProps = {
  formAction: (payload: FormData) => void;
  formKey: number;
};

export function AnalysisForm({ formAction, formKey }: AnalysisFormProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileName(file ? file.name : null);
  };
  
  const handleRemoveFile = () => {
    setFileName(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  // Reset form when key changes after successful submission
  if (formRef.current && formRef.current.getAttribute('data-form-key') !== String(formKey)) {
    formRef.current.reset();
    if (fileName) {
        setFileName(null);
    }
  }

  return (
    <form
      ref={formRef}
      key={formKey}
      data-form-key={formKey}
      action={formAction}
      className="space-y-6"
    >
      <div className="space-y-2">
        <Label htmlFor="moleculeName">Molecule Name</Label>
        <Input
          id="moleculeName"
          name="moleculeName"
          placeholder="e.g., Adalimumab"
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="country">Country</Label>
        <Select name="country">
          <SelectTrigger id="country">
            <SelectValue placeholder="Select a country" />
          </SelectTrigger>
          <SelectContent>
            {countries.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="relative flex items-center justify-center text-xs uppercase text-muted-foreground">
        <div className="w-full flex-shrink border-t"></div>
        <span className="flex-shrink-0 px-2">Or</span>
        <div className="w-full flex-shrink border-t"></div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pdfFile">Upload Internal PDF</Label>
        {fileName ? (
          <div className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm">
            <p className="truncate">{fileName}</p>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-6 w-6 shrink-0"
              onClick={handleRemoveFile}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="relative">
            <UploadCloud className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="pdfFile"
              name="pdfFile"
              type="file"
              accept=".pdf"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="pl-10 file:mr-4 file:border-0 file:bg-transparent file:py-2 file:font-medium file:text-primary hover:file:cursor-pointer"
            />
          </div>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
