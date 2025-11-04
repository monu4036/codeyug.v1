export function CodeYugLogo({ className = "" }: { className?: string }) {
  return (
    <a href="/" className={`flex items-center space-x-3 ${className}`}>
      <img 
        src="https://page.gensparksite.com/v1/base64_upload/8cd659b9199683894428860bdd083c84" 
        alt="CodeYug Logo" 
        className="w-10 h-10 object-contain"
      />
      <span className="text-xl font-bold text-foreground">CodeYug</span>
    </a>
  )
}
