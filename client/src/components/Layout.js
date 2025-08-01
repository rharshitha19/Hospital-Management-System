export default function Layout({ children }) {
  return (
    <div className="container py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {children}
    </div>
  );
}
