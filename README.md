# 💎 Ruby Query

A simple, single-turn AI-powered search application focused on precious stones supply chain and logistics. Built with Next.js, Google Gemini AI, and Tailwind CSS.

## 🚀 Features

- **Centered Search Interface**: Clean, intuitive search box for user queries
- **AI-Powered Responses**: Leverages Google Gemini API for intelligent answers
- **Secure API**: API key is safely stored server-side, never exposed to clients
- **Loading States**: Elegant loading spinner during API calls
- **Error Handling**: Graceful error messages for various failure scenarios
- **Mobile Responsive**: Optimized for all device sizes using Tailwind CSS
- **Single-Turn Focus**: No conversation memory - each query is independent
- **Specialized Domain**: Focuses on precious stones, mining, certification, and logistics

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom ruby color palette
- **AI**: Google Generative AI (Gemini Pro)
- **Deployment**: Ready for Vercel, Netlify, or similar platforms

## 📁 Project Structure

```
ruby-query/
├── app/
│   ├── api/
│   │   └── search/
│   │       └── route.ts          # Secure API endpoint for Gemini
│   ├── globals.css               # Tailwind CSS imports
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Main search interface
├── .env.example                  # Environment variables template
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.js            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
```

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

1. Copy the environment template:
```bash
cp .env.example .env.local
```

2. Get your Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

3. Add your API key to `.env.local`:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## 🔒 Security Features

- **Server-Side API Calls**: Gemini API key is only used on the server
- **Input Validation**: All user inputs are validated before processing
- **Error Sanitization**: Internal errors are not exposed to users
- **Environment Variables**: Sensitive data is stored in environment variables

## 🎨 Design Decisions

### Color Scheme
- Custom ruby color palette (ruby-50 to ruby-900)
- Gradient backgrounds for visual appeal
- High contrast for accessibility

### User Experience
- **Loading States**: Clear feedback during API calls
- **Error Messages**: User-friendly error handling
- **Example Questions**: Helps users understand the app's capabilities
- **Responsive Design**: Works on all screen sizes

### Performance
- **Single API Route**: Centralized handling of Gemini requests
- **Client-Side State Management**: React hooks for efficient updates
- **Optimized Bundle**: Next.js automatic optimizations

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px - Single column layout
- **Tablet**: 768px - 1024px - Optimized spacing
- **Desktop**: > 1024px - Full layout with optimal spacing

## 🧠 How It Works

1. **User Input**: User types a question about precious stones
2. **Form Submission**: Frontend sends POST request to `/api/search`
3. **API Processing**: 
   - Server validates the input
   - Constructs specialized prompt for Gemini
   - Calls Gemini API with user's question
4. **Response Handling**: 
   - Server returns formatted response
   - Frontend displays the answer
   - Error handling for any failures

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `GEMINI_API_KEY` in Vercel's environment variables
4. Deploy!

### Other Platforms

For other deployment platforms:
1. Ensure Node.js 18+ support
2. Set the `GEMINI_API_KEY` environment variable
3. Run `npm run build` and `npm start`

## 🧪 Example Queries

The app works best with questions about:
- Diamond certification and tracking
- Ruby mining logistics
- Emerald authenticity verification
- Sapphire market journeys
- Supply chain challenges
- Mining processes
- Trading procedures
- Certification standards

## 🔧 Customization

### Adding New Features
- **Conversation History**: Modify the API to store conversation state
- **Multiple AI Models**: Add support for other AI providers
- **Advanced Filtering**: Add category-based search filters
- **Export Options**: Add PDF or text export for responses

### Styling Changes
- **Color Themes**: Modify `tailwind.config.js` for different color schemes
- **Layout**: Update components in `app/page.tsx`
- **Typography**: Adjust font settings in `app/layout.tsx`

## 🐛 Troubleshooting

### Common Issues

1. **API Key Error**: Ensure `GEMINI_API_KEY` is set correctly in `.env.local`
2. **Build Errors**: Run `npm install` to ensure all dependencies are installed
3. **TypeScript Errors**: Check that all types are properly imported
4. **Styling Issues**: Ensure Tailwind CSS is properly configured

### Error Messages

- **"Service temporarily unavailable"**: API key is missing or invalid
- **"Something went wrong"**: Network or API error
- **"Please provide a valid search query"**: Empty or invalid input

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Google Generative AI API](https://ai.google.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

Built with ❤️ for precious stones enthusiasts and supply chain professionals.